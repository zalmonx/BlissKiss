import { getCurrentUser, getCart, saveCart, showToast } from '../state.js';

export function renderCart(container) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `<div class="text-center py-5"><h2>Access Denied</h2><p>Please login to view your cart.</p><a href="#/login" class="btn-luxury mt-3">Sign In</a></div>`;
        return;
    }

    const cart = getCart().filter(item => item.userId === user.userId);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    container.innerHTML = `
        <div class="row mt-4 g-5">
            <div class="col-lg-8">
                <h1 class="brand-font mb-4"><i class="fa-solid fa-bag-shopping me-2"></i> Shopping Bag</h1>
                ${cart.length > 0 ? `
                    <div class="table-responsive">
                        <table class="table align-middle">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                ${cart.map(item => `
                                    <tr>
                                        <td>
                                            <div class="d-flex align-items-center">
                                                <img src="${item.product.imagePath}" alt="${item.product.productName}" class="rounded border me-3" style="width: 70px; height: 70px; object-fit: cover;">
                                                <div>
                                                    <h5 class="mb-0 font-weight-600">${item.product.productName}</h5>
                                                    <small class="text-muted">${item.product.category}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td>฿${item.price.toLocaleString()}</td>
                                        <td>
                                            <div class="input-group" style="width: 120px;">
                                                <button class="btn btn-outline-secondary btn-sm adjust-qty-btn" data-id="${item.cartItemId}" data-action="dec">-</button>
                                                <input type="text" class="form-control text-center form-control-sm px-1" value="${item.quantity}" readonly>
                                                <button class="btn btn-outline-secondary btn-sm adjust-qty-btn" data-id="${item.cartItemId}" data-action="inc">+</button>
                                            </div>
                                        </td>
                                        <td class="font-weight-600">฿${(item.price * item.quantity).toLocaleString()}</td>
                                        <td>
                                            <button class="btn btn-sm btn-link text-danger remove-cart-btn" data-id="${item.cartItemId}"><i class="fa-solid fa-trash-can"></i></button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="text-center py-5 bg-white border rounded-4 shadow-sm">
                        <p class="text-muted mb-0">Your bag is currently empty.</p>
                    </div>
                `}
            </div>
            
            <div class="col-lg-4">
                <div class="card border-0 shadow-sm rounded-4 p-4 bg-white mt-lg-5">
                    <h3 class="brand-font mb-4">Order Summary</h3>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Subtotal</span>
                        <span class="font-weight-600">฿${subtotal.toLocaleString()}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Shipping</span>
                        <span class="text-success">Free Delivery</span>
                    </div>
                    <hr class="my-4">
                    <div class="d-flex justify-content-between mb-4">
                        <span class="h5 mb-0">Total</span>
                        <span class="h5 mb-0 font-weight-700" style="color: var(--primary);">฿${subtotal.toLocaleString()}</span>
                    </div>
                    <button class="btn-luxury w-100 py-3" id="checkout-btn" ${cart.length === 0 ? 'disabled' : ''}>Checkout Now</button>
                </div>
            </div>
        </div>
    `;

    // Add Cart Event Listeners
    container.querySelectorAll(".adjust-qty-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.id);
            const action = btn.dataset.action;
            let fullCart = getCart();
            const item = fullCart.find(i => i.cartItemId === id);

            if (item) {
                if (action === "inc") {
                    item.quantity++;
                } else if (action === "dec" && item.quantity > 1) {
                    item.quantity--;
                }
                saveCart(fullCart);
                renderCart(container);
            }
        });
    });

    container.querySelectorAll(".remove-cart-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.id);
            let fullCart = getCart();
            fullCart = fullCart.filter(i => i.cartItemId !== id);
            saveCart(fullCart);
            showToast("Item removed from your bag.", "info");
            renderCart(container);
        });
    });

    if (cart.length > 0) {
        container.querySelector("#checkout-btn").addEventListener("click", () => {
            window.location.hash = "#/checkout";
        });
    }
}
