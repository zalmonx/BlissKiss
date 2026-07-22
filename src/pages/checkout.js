import { getCurrentUser, getCart, saveCart, showToast } from '../state.js';

export function renderCheckout(container) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="text-center py-5">
                <h2>Access Denied</h2>
                <p>Please login to proceed to checkout.</p>
                <a href="#/login" class="btn-luxury mt-3 d-inline-block" style="text-decoration: none;">Sign In</a>
            </div>
        `;
        return;
    }

    const cart = getCart().filter(item => item.userId === user.userId);
    if (cart.length === 0) {
        window.location.hash = "#/cart";
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    container.innerHTML = `
        <div class="row mt-4 g-5">
            <div class="col-lg-8">
                <h1 class="brand-font mb-4"><i class="fa-solid fa-credit-card me-2"></i> Checkout</h1>
                
                <div class="bg-white border rounded-4 shadow-sm p-4 mb-4">
                    <form id="checkout-form">
                        <h3 class="brand-font mb-3">Shipping Address</h3>
                        <div class="mb-4">
                            <label for="address" class="form-label font-weight-600">Address</label>
                            <textarea id="address" class="form-control rounded-3" rows="3" placeholder="Enter your full shipping address here..." required></textarea>
                        </div>

                        <h3 class="brand-font mb-3">Shipping Method</h3>
                        <div class="mb-4 bg-light p-3 rounded-4">
                            <div class="form-check mb-2">
                                <input class="form-check-input shipping-method-radio" type="radio" name="ShippingMethod" id="ship-standard" value="Standard" checked data-fee="0">
                                <label class="form-check-label" for="ship-standard">
                                    Standard <span class="text-muted">(Free Delivery)</span>
                                </label>
                            </div>
                            <div class="form-check mb-2">
                                <input class="form-check-input shipping-method-radio" type="radio" name="ShippingMethod" id="ship-express" value="Express" data-fee="30">
                                <label class="form-check-label" for="ship-express">
                                    Express <span class="text-muted">(+฿30)</span>
                                </label>
                            </div>
                            <div class="form-check">
                                <input class="form-check-input shipping-method-radio" type="radio" name="ShippingMethod" id="ship-premium" value="Premium" data-fee="70">
                                <label class="form-check-label" for="ship-premium">
                                    Premium <span class="text-muted">(+฿70)</span>
                                </label>
                            </div>
                        </div>

                        <h3 class="brand-font mb-3">Payment Method</h3>
                        <div class="mb-4 bg-light p-3 rounded-4">
                            <div class="form-check mb-2">
                                <input class="form-check-input payment-method-radio" type="radio" name="PaymentMethod" id="pay-cod" value="CashOnDelivery" checked>
                                <label class="form-check-label" for="pay-cod">
                                    Cash On Delivery
                                </label>
                            </div>
                            <div class="form-check mb-2">
                                <input class="form-check-input payment-method-radio" type="radio" name="PaymentMethod" id="pay-promptpay" value="PromptPay">
                                <label class="form-check-label" for="pay-promptpay">
                                    PromptPay (QR Code)
                                </label>
                            </div>
                            <div class="form-check">
                                <input class="form-check-input payment-method-radio" type="radio" name="PaymentMethod" id="pay-mobile" value="MobileBanking">
                                <label class="form-check-label" for="pay-mobile">
                                    Mobile Banking
                                </label>
                            </div>
                        </div>

                        <!-- PromptPay QR Code -->
                        <div id="qrCodeSection" class="border rounded-4 p-4 mb-4 text-center" style="display: none;">
                            <h4 class="brand-font mb-2">PromptPay QR Code</h4>
                            <p class="text-muted mb-3">Scan the QR Code below to make your payment:</p>
                            <img src="/images/QR.jpg" alt="PromptPay QR Code" class="img-fluid rounded border shadow-sm mb-2" style="max-width: 220px;" />
                        </div>

                        <!-- Mobile Banking Details -->
                        <div id="mobileBankingSection" class="border rounded-4 p-4 mb-4" style="display: none;">
                            <h4 class="brand-font mb-3">Mobile Banking Details</h4>
                            <p class="text-muted">Please transfer to the following account details:</p>
                            <ul class="list-unstyled mb-0 bg-light p-3 rounded-3">
                                <li class="mb-2"><strong>Bank Name:</strong> Example Bank</li>
                                <li class="mb-2"><strong>Account Number:</strong> 123-456-789</li>
                                <li class="mb-2"><strong>Account Name:</strong> Bliss Kiss Co., Ltd.</li>
                                <li><strong>Amount:</strong> <span class="font-weight-700 text-primary" id="banking-transfer-amount">฿${subtotal.toLocaleString()}</span></li>
                            </ul>
                        </div>
                    </form>
                </div>
            </div>

            <div class="col-lg-4">
                <div class="card border-0 shadow-sm rounded-4 p-4 bg-white mt-lg-5">
                    <h3 class="brand-font mb-4">Order Summary</h3>
                    
                    <div class="mb-4" style="max-height: 250px; overflow-y: auto;">
                        ${cart.map(item => `
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <div class="d-flex align-items-center">
                                    <img src="${item.product.imagePath}" alt="${item.product.productName}" class="rounded border me-2" style="width: 45px; height: 45px; object-fit: cover;">
                                    <div>
                                        <h6 class="mb-0 font-weight-600 text-truncate" style="max-width: 140px;">${item.product.productName}</h6>
                                        <small class="text-muted">Qty: ${item.quantity}</small>
                                    </div>
                                </div>
                                <span class="font-weight-600">฿${(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <hr class="my-3">
                    
                    <div class="d-flex justify-content-between mb-2">
                        <span>Subtotal</span>
                        <span class="font-weight-600">฿${subtotal.toLocaleString()}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Shipping</span>
                        <span class="font-weight-600" id="summary-shipping-fee">Free</span>
                    </div>
                    <hr class="my-3">
                    <div class="d-flex justify-content-between mb-4">
                        <span class="h5 mb-0">Total</span>
                        <span class="h5 mb-0 font-weight-700 text-primary" id="summary-total">฿${subtotal.toLocaleString()}</span>
                    </div>
                    <button type="submit" form="checkout-form" class="btn-luxury w-100 py-3">Confirm and Place Order</button>
                </div>
            </div>
        </div>
    `;

    // Dynamic Updates for Shipping Fee and Total
    const shippingRadios = container.querySelectorAll(".shipping-method-radio");
    const summaryShippingFee = container.querySelector("#summary-shipping-fee");
    const summaryTotal = container.querySelector("#summary-total");
    const bankingTransferAmount = container.querySelector("#banking-transfer-amount");

    function updateTotals() {
        let fee = 0;
        shippingRadios.forEach(radio => {
            if (radio.checked) {
                fee = parseInt(radio.dataset.fee);
            }
        });

        summaryShippingFee.textContent = fee === 0 ? "Free" : `฿${fee.toLocaleString()}`;
        const total = subtotal + fee;
        summaryTotal.textContent = `฿${total.toLocaleString()}`;
        if (bankingTransferAmount) {
            bankingTransferAmount.textContent = `฿${total.toLocaleString()}`;
        }
    }

    shippingRadios.forEach(radio => {
        radio.addEventListener("change", updateTotals);
    });

    // Dynamic updates for Payment Method Sections
    const paymentRadios = container.querySelectorAll(".payment-method-radio");
    const qrCodeSection = container.querySelector("#qrCodeSection");
    const mobileBankingSection = container.querySelector("#mobileBankingSection");

    paymentRadios.forEach(radio => {
        radio.addEventListener("change", () => {
            if (container.querySelector("#pay-promptpay").checked) {
                qrCodeSection.style.display = "block";
                mobileBankingSection.style.display = "none";
            } else if (container.querySelector("#pay-mobile").checked) {
                qrCodeSection.style.display = "none";
                mobileBankingSection.style.display = "block";
            } else {
                qrCodeSection.style.display = "none";
                mobileBankingSection.style.display = "none";
            }
        });
    });

    // Handle Form Submission
    container.querySelector("#checkout-form").addEventListener("submit", (e) => {
        e.preventDefault();

        // 1. Gather order details
        const address = container.querySelector("#address").value;

        let selectedShipping = "Standard";
        let fee = 0;
        shippingRadios.forEach(radio => {
            if (radio.checked) {
                selectedShipping = radio.value;
                fee = parseInt(radio.dataset.fee);
            }
        });

        let selectedPayment = "CashOnDelivery";
        paymentRadios.forEach(radio => {
            if (radio.checked) {
                selectedPayment = radio.value;
            }
        });

        const orderId = "BK-" + Math.floor(100000 + Math.random() * 900000);

        const newOrder = {
            orderId: orderId,
            userId: user.userId,
            orderDate: new Date().toLocaleString("en-GB"),
            shippingMethod: selectedShipping,
            shippingFee: fee,
            paymentMethod: selectedPayment,
            shippingAddress: address,
            items: cart.map(item => ({
                productName: item.product.productName,
                quantity: item.quantity,
                price: item.price,
                imagePath: item.product.imagePath
            })),
            totalAmount: subtotal + fee
        };

        // 2. Save order in localStorage
        let orders = JSON.parse(localStorage.getItem("orders")) || [];
        orders.push(newOrder);
        localStorage.setItem("orders", JSON.stringify(orders));

        // 3. Clear cart for this user
        let fullCart = getCart();
        fullCart = fullCart.filter(item => item.userId !== user.userId);
        saveCart(fullCart);

        // 4. Show success notification
        showToast("Order placed successfully! Thank you for shopping with us.", "success");

        // 5. Redirect to order success page
        window.location.hash = `#/order-success?orderId=${orderId}`;
    });
}
