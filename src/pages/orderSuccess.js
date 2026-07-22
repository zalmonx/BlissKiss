import { getCurrentUser, showToast } from '../state.js';

export function renderOrderSuccess(container, orderId) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `
            <div class="text-center py-5">
                <h2>Access Denied</h2>
                <p>Please login to view order details.</p>
                <a href="#/login" class="btn-luxury mt-3 d-inline-block" style="text-decoration: none;">Sign In</a>
            </div>
        `;
        return;
    }

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const order = orders.find(o => o.orderId === orderId && o.userId === user.userId);

    if (!order) {
        container.innerHTML = `
            <div class="text-center py-5">
                <h2>Order Not Found</h2>
                <p>We couldn't find the order details for the requested ID.</p>
                <a href="#/products" class="btn-luxury mt-3 d-inline-block" style="text-decoration: none;">Shop Products</a>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="container my-5 animate__animated animate__fadeIn" style="max-width: 800px;">
            <div class="text-center mb-5">
                <div class="d-inline-flex align-items-center justify-content-center bg-success text-white rounded-circle mb-3" style="width: 80px; height: 80px;">
                    <i class="fa-solid fa-circle-check fa-3x animate__animated animate__bounceIn"></i>
                </div>
                <h1 class="brand-font display-5 font-weight-700">Thank You!</h1>
                <p class="text-muted lead">Your order has been placed successfully.</p>
            </div>

            <div class="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4">
                <div class="row g-4 mb-4">
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-muted font-weight-600 small mb-1">Order ID</h6>
                        <p class="h5 font-weight-700 text-primary mb-0">#${order.orderId}</p>
                    </div>
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-muted font-weight-600 small mb-1">Order Date</h6>
                        <p class="mb-0 font-weight-600">${order.orderDate}</p>
                    </div>
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-muted font-weight-600 small mb-1">Shipping Method</h6>
                        <p class="mb-0 font-weight-600">${order.shippingMethod}</p>
                    </div>
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-muted font-weight-600 small mb-1">Payment Method</h6>
                        <p class="mb-0 font-weight-600">${order.paymentMethod}</p>
                    </div>
                </div>

                <hr class="my-4">

                <h3 class="brand-font mb-3">Items Ordered</h3>
                <div class="table-responsive mb-4">
                    <table class="table align-middle">
                        <thead>
                            <tr class="text-muted">
                                <th>Product</th>
                                <th class="text-center">Quantity</th>
                                <th class="text-end">Price</th>
                                <th class="text-end">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${order.items.map(item => `
                                <tr>
                                    <td>
                                        <div class="d-flex align-items-center">
                                            <img src="${item.imagePath}" alt="${item.productName}" class="rounded border me-3" style="width: 50px; height: 50px; object-fit: cover;">
                                            <span class="font-weight-600">${item.productName}</span>
                                        </div>
                                    </td>
                                    <td class="text-center font-weight-600">${item.quantity}</td>
                                    <td class="text-end font-weight-600">฿${item.price.toLocaleString()}</td>
                                    <td class="text-end font-weight-700">฿${(item.price * item.quantity).toLocaleString()}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <hr class="my-4">

                <div class="row justify-content-end">
                    <div class="col-md-5">
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Shipping Fee:</span>
                            <span class="font-weight-600">${order.shippingFee === 0 ? "Free" : "฿" + order.shippingFee}</span>
                        </div>
                        <div class="d-flex justify-content-between h4 mb-0 pt-2 border-top">
                            <span class="font-weight-700">Total:</span>
                            <span class="font-weight-700 text-primary">฿${order.totalAmount.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center mt-5">
                <a href="#/products" class="btn-luxury py-3 px-5 d-inline-block text-center" style="text-decoration: none;"><i class="fa-solid fa-store me-2"></i> Continue Shopping</a>
                <button id="download-receipt-btn" class="btn btn-outline-success py-3 px-5 rounded-pill font-weight-600"><i class="fa-solid fa-file-pdf me-2"></i> Download Receipt (PDF)</button>
            </div>
        </div>
    `;

    const loadHtml2Pdf = () => {
        return new Promise((resolve) => {
            if (window.html2pdf) {
                resolve(window.html2pdf);
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
            script.onload = () => resolve(window.html2pdf);
            document.head.appendChild(script);
        });
    };

    // Download Receipt as PDF
    document.getElementById("download-receipt-btn").addEventListener("click", async () => {
        showToast("Generating PDF receipt...", "info");
        const html2pdf = await loadHtml2Pdf();
        
        // Create dynamic receipt element
        const receiptContainer = document.createElement('div');
        receiptContainer.style.position = 'absolute';
        receiptContainer.style.left = '-9999px';
        receiptContainer.style.top = '-9999px';
        receiptContainer.innerHTML = `
            <div id="receipt-pdf-template" style="padding: 40px; font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; background: #fff; width: 650px; margin: 0 auto; border: 1px solid #eaeaea; border-radius: 8px;">
                <!-- Logo & Header -->
                <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="font-family: 'Playfair Display', serif; font-size: 32px; margin: 0; color: #b8926a; letter-spacing: 2px;">Bliss <span style="color: #333;">Kiss</span></h1>
                    <p style="margin: 5px 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1.5px; color: #999;">Awaken the beauty of every feeling</p>
                </div>
                
                <div style="border-bottom: 2px solid #b8926a; padding-bottom: 15px; margin-bottom: 20px;">
                    <h2 style="font-size: 20px; margin: 0; color: #111; text-transform: uppercase;">Receipt / ใบเสร็จรับเงิน</h2>
                </div>

                <!-- Order Meta -->
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px; font-size: 14px;">
                    <tr>
                        <td style="padding: 4px 0; color: #666; width: 35%;">Order ID / เลขที่สั่งซื้อ:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">#${order.orderId}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Order Date / วันที่สั่งซื้อ:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${order.orderDate}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Customer Name / ผู้ซื้อ:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${user.name}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Email / อีเมล:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${user.email}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666; vertical-align: top;">Shipping Address / ที่อยู่จัดส่ง:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111; line-height: 1.4;">${order.shippingAddress}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Shipping Method / วิธีจัดส่ง:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${order.shippingMethod}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Payment Method / ช่องทางชำระเงิน:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${order.paymentMethod}</td>
                    </tr>
                </table>

                <!-- Items Table -->
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px; font-size: 14px;">
                    <thead>
                        <tr style="border-bottom: 1px solid #ccc; text-align: left; color: #666;">
                            <th style="padding: 8px 0; font-weight: 600;">Product / สินค้า</th>
                            <th style="padding: 8px 0; font-weight: 600; text-align: center; width: 15%;">Qty / จำนวน</th>
                            <th style="padding: 8px 0; font-weight: 600; text-align: right; width: 25%;">Price / ราคา</th>
                            <th style="padding: 8px 0; font-weight: 600; text-align: right; width: 25%;">Total / รวม</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.items.map(item => `
                            <tr style="border-bottom: 1px solid #eee;">
                                <td style="padding: 10px 0; font-weight: 600; color: #111;">${item.productName}</td>
                                <td style="padding: 10px 0; text-align: center; color: #555;">${item.quantity}</td>
                                <td style="padding: 10px 0; text-align: right; color: #555;">฿${item.price.toLocaleString()}</td>
                                <td style="padding: 10px 0; text-align: right; font-weight: 600; color: #111;">฿${(item.price * item.quantity).toLocaleString()}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <!-- Totals -->
                <div style="width: 50%; margin-left: auto; font-size: 14px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 6px; color: #666;">
                        <span>Subtotal / ยอดรวมสินค้า:</span>
                        <span>฿${(order.totalAmount - order.shippingFee).toLocaleString()}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px; color: #666;">
                        <span>Shipping Fee / ค่าจัดส่ง:</span>
                        <span>${order.shippingFee === 0 ? "Free / ฟรี" : "฿" + order.shippingFee}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; border-top: 1px solid #ccc; padding-top: 10px; font-size: 18px; font-weight: 700; color: #b8926a;">
                        <span>Total / ยอดรวมสุทธิ:</span>
                        <span>฿${order.totalAmount.toLocaleString()}</span>
                    </div>
                </div>

                <!-- Footer message -->
                <div style="text-align: center; margin-top: 40px; border-top: 1px dashed #ccc; padding-top: 20px; font-size: 12px; color: #999;">
                    <p style="margin: 0;">Thank you for your support! / ขอบคุณที่ไว้วางใจให้เราบริการ</p>
                    <p style="margin: 5px 0 0;">Bliss Kiss Perfume & Luxury Cosmetics</p>
                </div>
            </div>
        `;
        document.body.appendChild(receiptContainer);
        
        const opt = {
            margin:       [15, 15, 15, 15],
            filename:     `BlissKiss_Receipt_${order.orderId}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
        html2pdf().set(opt).from(receiptContainer.firstElementChild).save().then(() => {
            document.body.removeChild(receiptContainer);
            showToast("Receipt downloaded successfully.", "success");
        }).catch(err => {
            console.error(err);
            showToast("Failed to generate PDF.", "error");
            document.body.removeChild(receiptContainer);
        });
    });
}
