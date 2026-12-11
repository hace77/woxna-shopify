if (!customElements.get('product-form')) {
  customElements.define(
    'product-form',
    class ProductForm extends HTMLElement {
      constructor() {
        super();

        this.form = this.querySelector('form');
        this.submitButton = this.querySelector('[type="submit"]');
        this.submitButtonText = this.submitButton?.querySelector('span');
        this.hideErrors = this.dataset.hideErrors === 'true';

        if (this.variantIdInput) this.variantIdInput.disabled = false;

        // Sticky ATC has its own product-form markup but must delegate to the main
        // product-form (via sticky-add-to-cart.js) so gift-box auto-add still runs.
        if (this.classList.contains('sticky-add-to-cart__form')) {
          return;
        }

        this.form.addEventListener('submit', this.onSubmitHandler.bind(this));

        // Initialize cart component asynchronously
        this.initializeCart();

        if (document.querySelector('cart-drawer')) this.submitButton.setAttribute('aria-haspopup', 'dialog');
      }

      async initializeCart() {
        this.cart = await this.findCartComponent();
        console.log('Cart component initialized:', this.cart);
      }

      async onSubmitHandler(evt) {
        evt.preventDefault();
        if (this.submitButton.getAttribute('aria-disabled') === 'true') return;
        
        // Prevent submission if a disabled variant is selected
        const selectedVariantInput = this.form.querySelector('input[name="id"]');
        const selectedRadio = this.form.querySelector('input[type="radio"]:checked.js-disabled-variant');
        if (selectedRadio && selectedRadio.classList.contains('js-disabled-variant')) {
          // Don't submit form if disabled variant is selected
          return;
        }

        // Wait for cart to be initialized
        if (!this.cart) {
          await this.initializeCart();
        }

        this.handleErrorMessage();

        this.submitButton.setAttribute('aria-disabled', true);
        this.submitButton.classList.add('loading');
        this.querySelector('.loading__spinner').classList.remove('hidden');

        const config = fetchConfig('javascript');
        config.headers['X-Requested-With'] = 'XMLHttpRequest';
        delete config.headers['Content-Type'];

        const formData = new FormData(this.form);
        const sectionsPayload = this.cart
          ? this.cart.getSectionsToRender().map((section) => section.id).join(',')
          : '';
        if (this.cart) {
          formData.append('sections', sectionsPayload);
          formData.append('sections_url', window.location.pathname);
          this.cart.setActiveElement(document.activeElement);
        }

        const variantId = formData.get('id');
        const quantity = parseInt(formData.get('quantity'), 10) || 1;
        const linesUpdateDeferred = this.createCartLinesUpdateEvent(variantId, quantity);
        const giftBoxVariantId = this.getGiftBoxVariantId();

        try {
          const response = giftBoxVariantId
            ? await this.addProductWithGiftBox({
                formData,
                variantId,
                giftBoxVariantId,
                quantity,
                sectionsPayload,
              })
            : await this.addProductFromForm(formData, config);

          if (response.status) {
            publish(PUB_SUB_EVENTS.cartError, {
              source: 'product-form',
              productVariantId: variantId,
              errors: response.errors || response.description,
              message: response.message,
            });
            this.handleErrorMessage(response.description);
            this.dispatchCartErrorEvent(response.description || response.message, 'INVALID');
            linesUpdateDeferred?.reject(new Error(response.description || response.message));

            const soldOutMessage = this.submitButton.querySelector('.sold-out-message');
            if (!soldOutMessage) return;
            this.submitButton.setAttribute('aria-disabled', true);
            this.submitButtonText.classList.add('hidden');
            soldOutMessage.classList.remove('hidden');
            this.error = true;
            return;
          }

          if (!this.cart) {
            this.resolveCartLinesUpdate(linesUpdateDeferred);
            window.location = window.routes.cart_url;
            return;
          }

          // Remove leftover gift boxes from earlier tests/parents that were never cleared.
          let renderResponse = response;
          try {
            if (typeof CartItems !== 'undefined') {
              const cartAfterAdd = await CartItems.fetchCartData();
              const prunedState = await CartItems.pruneOrphanGiftBoxes(
                cartAfterAdd,
                this.cart.getSectionsToRender()
              );
              if (prunedState && !prunedState.errors && prunedState.sections) {
                renderResponse = prunedState;
              }
            }
          } catch (pruneError) {
            console.error('Gift box prune after add failed', pruneError);
          }

          this.resolveCartLinesUpdate(linesUpdateDeferred);

          const startMarker = CartPerformance.createStartingMarker('add:wait-for-subscribers');
          if (!this.error) {
            publish(PUB_SUB_EVENTS.cartUpdate, {
              source: 'product-form',
              productVariantId: variantId,
              cartData: renderResponse,
            }).then(() => {
              CartPerformance.measureFromMarker('add:wait-for-subscribers', startMarker);
            });
          }
          this.error = false;

          const quickAddModal = this.closest('quick-add-modal');
          if (quickAddModal) {
            document.body.addEventListener(
              'modalClosed',
              () => {
                setTimeout(() => {
                  CartPerformance.measure('add:paint-updated-sections', () => {
                    this.cart.renderContents(renderResponse);
                  });
                });
              },
              { once: true }
            );
            quickAddModal.hide(true);
          } else {
            CartPerformance.measure('add:paint-updated-sections', () => {
              this.cart.renderContents(renderResponse);
            });
          }
        } catch (e) {
          console.error(e);
          this.dispatchCartErrorEvent(e.message || 'Network error', 'SERVICE_UNAVAILABLE');
          linesUpdateDeferred?.reject(e);
        } finally {
          this.submitButton.classList.remove('loading');
          if (this.cart && this.cart.classList.contains('is-empty')) this.cart.classList.remove('is-empty');
          if (!this.error) this.submitButton.removeAttribute('aria-disabled');
          this.querySelector('.loading__spinner').classList.add('hidden');

          CartPerformance.measureFromEvent('add:user-action', evt);
        }
      }

      async addProductFromForm(formData, config) {
        const requestConfig = { ...config, body: formData };
        const response = await fetch(`${routes.cart_add_url}`, requestConfig);
        return response.json();
      }

      async addProductWithGiftBox({ formData, variantId, giftBoxVariantId, quantity, sectionsPayload }) {
        // One request: gift box first, main product last → main stays on top in cart/checkout.
        const mainItem = {
          id: Number(variantId),
          quantity,
        };

        const sellingPlan = formData.get('selling_plan');
        if (sellingPlan) mainItem.selling_plan = Number(sellingPlan);

        const payload = {
          items: [
            {
              id: Number(giftBoxVariantId),
              quantity,
              properties: {
                _gift_box: '1',
                _gift_box_for: String(variantId),
              },
            },
            mainItem,
          ],
        };

        if (sectionsPayload) {
          payload.sections = sectionsPayload;
          payload.sections_url = window.location.pathname;
        }

        const response = await fetch(`${routes.cart_add_url}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        const data = await response.json();

        // If gift box is sold out/unavailable, Shopify rejects the whole bundle — add main only.
        if (data.status) {
          const fallbackConfig = fetchConfig('javascript');
          fallbackConfig.headers['X-Requested-With'] = 'XMLHttpRequest';
          delete fallbackConfig.headers['Content-Type'];
          return this.addProductFromForm(formData, fallbackConfig);
        }

        return data;
      }

      getGiftBoxVariantId() {
        const mapElement = this.querySelector('[data-gift-box-map]');
        if (!mapElement) return null;

        let map;
        try {
          map = JSON.parse(mapElement.textContent);
        } catch (error) {
          console.error('Invalid gift box map', error);
          return null;
        }

        if (!map || map.skip) return null;

        // Product-level gift box wins (combos/bundles). Never also use variant.
        if (map.hasProductGiftBox) {
          return map.productVariantId || null;
        }

        const selectedVariantId = this.form?.querySelector('[name="id"]')?.value;
        if (!selectedVariantId || !map.variants) return null;

        return map.variants[selectedVariantId] || null;
      }

      handleErrorMessage(errorMessage = false) {
        if (this.hideErrors) return;

        this.errorMessageWrapper =
          this.errorMessageWrapper || this.querySelector('.product-form__error-message-wrapper');
        if (!this.errorMessageWrapper) return;
        this.errorMessage = this.errorMessage || this.errorMessageWrapper.querySelector('.product-form__error-message');

        this.errorMessageWrapper.toggleAttribute('hidden', !errorMessage);

        if (errorMessage) {
          this.errorMessage.textContent = errorMessage;
        }
      }

      toggleSubmitButton(disable = true, text, customText = null) {
        if (disable) {
          this.submitButton.setAttribute('disabled', 'disabled');
          // Use custom text (variant button text) if available, otherwise use default sold out text
          this.submitButtonText.textContent = customText || text || window.variantStrings.soldOut;
        } else {
          this.submitButton.removeAttribute('disabled');
          // Use custom text (variant button text) if available, otherwise fall back to default
          this.submitButtonText.textContent = customText || window.variantStrings.addToCart;
        }
      }

      createCartLinesUpdateEvent(variantId, quantity) {
        const { CartLinesUpdateEvent } = window.StandardEvents || {};
        if (!CartLinesUpdateEvent) return null;

        const deferred = CartLinesUpdateEvent.createPromise();
        this.dispatchEvent(
          new CartLinesUpdateEvent({
            action: 'add',
            context: 'product',
            lines: [{ merchandiseId: variantId, quantity }],
            promise: deferred.promise,
          })
        );
        return deferred;
      }

      resolveCartLinesUpdate(deferred) {
        if (!deferred) return;
        const { CartLinesUpdateEvent } = window.StandardEvents || {};
        if (!CartLinesUpdateEvent) return;

        const pendingCartDataPromise = typeof CartItems !== 'undefined'
          ? CartItems.fetchCartData()
          : fetch(`${routes.cart_url}.json`).then((response) => response.json());

        pendingCartDataPromise
          .then((cart) => {
            if (!cart?.currency) return deferred.reject(new Error('Missing currency in cart response'));
            deferred.resolve({ cart: CartLinesUpdateEvent.createCartFromAjaxResponse(cart) });
          })
          .catch((e) => deferred.reject(e));
      }

      dispatchCartErrorEvent(message, code) {
        const { CartErrorEvent } = window.StandardEvents || {};
        if (!CartErrorEvent) return;
        this.dispatchEvent(new CartErrorEvent({ error: message, code }));
      }

      get variantIdInput() {
        return this.form.querySelector('[name=id]');
      }

      findCartComponent() {
        // First try to find cart drawer
        let cart = document.querySelector('cart-drawer');
        
        // If cart drawer is not found, wait a bit and try again
        if (!cart) {
          // Check if we should be using cart drawer based on theme settings
          const cartType = window.themeSettings?.cart_type || 'drawer';
          if (cartType === 'drawer') {
            // Wait for cart drawer to be available
            return new Promise((resolve) => {
              const checkForCartDrawer = () => {
                cart = document.querySelector('cart-drawer');
                if (cart) {
                  resolve(cart);
                } else {
                  setTimeout(checkForCartDrawer, 100);
                }
              };
              checkForCartDrawer();
            });
          }
        }
        
        // Fallback to cart notification if cart drawer is not available
        return cart || document.querySelector('cart-notification');
      }
    }
  );
}

// Product Page Upsell Form Handler
document.addEventListener('DOMContentLoaded', function() {
  const upsellForms = document.querySelectorAll('[data-product-page-upsell-form]');
  
  upsellForms.forEach(form => {
    form.addEventListener('submit', handleProductPageUpsellSubmit);
  });
});

async function handleProductPageUpsellSubmit(event) {
  event.preventDefault();
  
  const form = event.target;
  const button = form.querySelector('[data-product-page-upsell-button]');
  const originalText = button.textContent;

  // Disable button and show loading state
  button.disabled = true;
  button.textContent = 'Adding...';

  try {
    const variantId = form.querySelector('input[name="id"]').value;
    const quantity = form.querySelector('input[name="quantity"]').value;
    
    // Same approach as your existing cart system
    const formData = new FormData();
    formData.append('id', variantId);
    formData.append('quantity', quantity);
    formData.append('sections', 'cart-drawer,cart-icon-bubble');
    formData.append('sections_url', window.location.pathname);
    
    const response = await fetch(window.routes.cart_add_url, {
      method: 'POST',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json'
      },
      body: formData
    });
    
    const result = await response.json();
    
    if (result.status) {
      throw new Error(result.description || 'Failed to add to cart');
    }
    
    // Update cart components (same as your existing system)
    const cart = document.querySelector('cart-drawer') || document.querySelector('cart-notification');
    if (cart && cart.renderContents) {
      cart.renderContents(result);
    }
    
    // Show success message
    button.textContent = 'Added!';
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 1000);
    
  } catch (error) {
    console.error('Product page upsell error:', error);
    button.textContent = 'Error - Try Again';
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 2000);
  }
}
