(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const l of t)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function a(t){const l={};return t.integrity&&(l.integrity=t.integrity),t.referrerPolicy&&(l.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?l.credentials="include":t.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(t){if(t.ep)return;t.ep=!0;const l=a(t);fetch(t.href,l)}})();function $(){const e=document.getElementById("navbar-links"),s=h(),a=window.location.hash||"#/";let i=0;s&&(i=v().filter(r=>r.userId===s.userId).reduce((r,o)=>r+o.quantity,0));let t=`
        <li class="nav-item">
            <a class="nav-link ${a.startsWith("#/products")?"active":""}" href="#/products">
                <i class="fa-solid fa-store me-1"></i> Products
            </a>
        </li>
        <li class="nav-item">
            <a class="nav-link ${a==="#/cart"?"active":""}" href="#/cart">
                <i class="fa-solid fa-cart-shopping me-1"></i> Cart
                ${i>0?`<span class="badge rounded-pill bg-danger ms-1" style="font-size: 0.75rem; vertical-align: middle;">${i}</span>`:""}
            </a>
        </li>
    `;s?(s.isAdmin&&(t+=`
                <li class="nav-item">
                    <a class="nav-link ${a.startsWith("#/admin")?"active":""}" href="#/admin">
                        <i class="fa-solid fa-user-gear me-1"></i> Admin Panel
                    </a>
                </li>
            `),t+=`
            <li class="nav-item">
                <a class="nav-link ${a==="#/profile"?"active":""}" href="#/profile">
                    <i class="fa-regular fa-user me-1"></i> Profile (${s.name})
                </a>
            </li>
        `):t+=`
            <li class="nav-item">
                <a class="nav-link ${a==="#/login"?"active":""}" href="#/login">
                    <i class="fa-solid fa-arrow-right-to-bracket me-1"></i> Sign In
                </a>
            </li>
        `,e.innerHTML=t}const j=[{productId:1,productName:"GRIS DIOR",description:"Charming & Sophisticated Fragrance. A scent that is mysterious, elegant, and awaken the beauty of every feeling.",price:2450,category:"Fragrance",imagePath:"/images/สินค้า/louis-vuitton-spell-on-you--LP0212_PM1_Side view.jpg"},{productId:2,productName:"OUD SPHAN",description:"Exquisite & Mysterious Oud. Deeply aromatic, rich wood notes blended with oriental warm spices.",price:3450,category:"Fragrance",imagePath:"/images/สินค้า/louis-vuitton-city-of-stars---LP0282_PM1_Side view.jpg"},{productId:3,productName:"ROSEVYRIA",description:"Elegant & Romantic Rose Notes. Freshly cut rose petals layered over soft white musk and light patchouli.",price:2950,category:"Fragrance",imagePath:"/images/สินค้า/perfume-01m.jpg"},{productId:8,productName:"Flower Know Palette",description:"Blue Eyeshadow Makeup Palette. Exquisite relief carving, highly pigmented mattes and sparkling shimmers.",price:123,category:"Makeup",imagePath:"/images/th-11134207-81zti-mfmbdx917h8va8.jpg"}],T=[{userId:1,name:"zalmonx",email:"jigsaw11791@gmail.com",password:"admin1234",isAdmin:!0,profilePicturePath:"images/eac72886b78ee85fc5fafe2fa7ff3cb6.jpg"},{userId:2,name:"chillguy",email:"chillguy@gmail.com",password:"password123",isAdmin:!1,profilePicturePath:"images/dc884-17262004042678.06fe99d7.webp"}];function O(){if(localStorage.getItem("users")||localStorage.setItem("users",JSON.stringify(T)),!localStorage.getItem("products"))localStorage.setItem("products",JSON.stringify(j));else try{let e=JSON.parse(localStorage.getItem("products"));if(e&&Array.isArray(e)){let s=!1;e.forEach(a=>{a.imagePath==="/images/product1.png"?(a.imagePath="/images/สินค้า/louis-vuitton-spell-on-you--LP0212_PM1_Side view.jpg",s=!0):a.imagePath==="/images/product2.png"?(a.imagePath="/images/สินค้า/louis-vuitton-city-of-stars---LP0282_PM1_Side view.jpg",s=!0):a.imagePath==="/images/product3.png"&&(a.imagePath="/images/สินค้า/perfume-01m.jpg",s=!0),a.imagePath&&a.imagePath.includes("/images/น้ำหอม/")&&(a.imagePath=a.imagePath.replace("/images/น้ำหอม/","/images/สินค้า/"),s=!0)}),s&&localStorage.setItem("products",JSON.stringify(e))}}catch(e){console.error("Migration error: ",e)}localStorage.getItem("cart")||localStorage.setItem("cart",JSON.stringify([]))}function k(){return JSON.parse(localStorage.getItem("users"))}function N(e){localStorage.setItem("users",JSON.stringify(e))}function y(){return JSON.parse(localStorage.getItem("products"))}function L(e){localStorage.setItem("products",JSON.stringify(e))}function v(){return JSON.parse(localStorage.getItem("cart"))}function w(e){localStorage.setItem("cart",JSON.stringify(e)),$()}function h(){return JSON.parse(sessionStorage.getItem("currentUser"))||null}function P(e){e?sessionStorage.setItem("currentUser",JSON.stringify(e)):sessionStorage.removeItem("currentUser"),$()}function p(e,s="success"){const a=document.getElementById("toast-container"),i=`toast-${Date.now()}`,r=`
        <div id="${i}" class="toast align-items-center text-white ${s==="success"?"bg-success":s==="error"?"bg-danger":"bg-dark"} border-0" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fa-solid ${s==="success"?"fa-circle-check":s==="error"?"fa-circle-xmark":"fa-circle-info"} me-2"></i> ${e}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;a.insertAdjacentHTML("beforeend",r);const o=document.getElementById(i);new bootstrap.Toast(o,{delay:3500}).show(),o.addEventListener("hidden.bs.toast",()=>{o.remove()})}function F(e){e.innerHTML=`
        <div class="hero-luxury text-center mt-4">
            <div class="hero-content-luxury">
                <h1>Bliss <span>Kiss</span></h1>
                <h2>Fragrance Perfume</h2>
                <p>
                    Experience the essence of luxury. Bliss Kiss fragrances make you shine, awakening the beauty of every feeling with meticulously crafted notes.
                </p>
                <div class="mb-4">
                    <a href="#/products" class="btn-luxury py-3 px-5 d-inline-block"><i class="fa-solid fa-store me-2"></i> Shop All Collections</a>
                </div>
            </div>
        </div>
    `}function H(e){let s=y();e.innerHTML=`
        <div class="row mb-5 mt-4">
            <div class="col-12">
                <h1 class="brand-font mb-4 text-left">Our Product</h1>
            </div>
        </div>

        <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 justify-content-center">
            ${s.length>0?s.map(a=>`
                <div class="col" style="max-width: 340px;">
                    <div class="card-luxury" style="text-align: center; cursor: pointer;"
                     onclick="window.location.hash='#/product/details/${a.productId}'">
                        <div class="card-img-wrapper">
                            <img class="card-img-top" src="${a.imagePath}" alt="${a.productName}"/>
                        </div>
                        <div class="card-body">
                            <h2 class="card-title" style="text-align: left;">${a.productName}</h2>
                            <p class="card-desc" style="text-align: left; line-height: 1.2;">${a.description.substring(0,75)}...</p>
                            <p class="card-price" style="text-align: left;">฿${a.price.toLocaleString()}</p>
                            <a href="#/product/details/${a.productId}" class="btn-luxury w-100">View Details</a>
                        </div>
                    </div>
                </div>
            `).join(""):`
                <div class="col-12 text-center py-5">
                    <p class="text-muted">No products found.</p>
                </div>
            `}
        </div>
    `}function R(e,s){const a=y().find(i=>i.productId===s);if(!a){e.innerHTML='<div class="text-center py-5"><h2>Product Not Found</h2><a href="#/products" class="btn-luxury mt-3">Back to Catalog</a></div>';return}e.innerHTML=`
        <div class="container my-5">
            <div class="row g-5 align-items-center">
                <!-- Left Column: Product Image -->
                <div class="col-md-5">
                    <div class="shadow-sm rounded-4 overflow-hidden border bg-white p-3">
                        <img src="${a.imagePath}" alt="${a.productName}" class="img-fluid w-100 rounded-3" style="object-fit: cover; max-height: 480px;" />
                    </div>
                </div>
                
                <!-- Right Column: Product Details & Form -->
                <div class="col-md-7">
                    <nav aria-label="breadcrumb" class="mb-3">
                        <ol class="breadcrumb bg-transparent p-0 mb-0">
                            <li class="breadcrumb-item"><a href="#/">Home</a></li>
                            <li class="breadcrumb-item"><a href="#/products">Products</a></li>
                            <li class="breadcrumb-item active text-muted" aria-current="page">${a.productName}</li>
                        </ol>
                    </nav>
                    
                    <h1 class="brand-font display-4 mb-2" style="font-size: 2.8rem;">${a.productName}</h1>
                    <p class="text-uppercase tracking-wider text-muted small mb-4" style="letter-spacing: 0.1em;">Category: ${a.category}</p>
                    
                    <h3 class="mb-4 font-weight-700" style="color: var(--primary); font-family: var(--font-body); font-size: 1.8rem;">฿${a.price.toLocaleString()}</h3>
                    
                    <div class="border-top border-bottom py-4 mb-4">
                        <h5 class="text-uppercase small font-weight-600 text-muted mb-2">Description</h5>
                        <p class="mb-0 text-secondary" style="font-size: 0.95rem; line-height: 1.7;">${a.description}</p>
                    </div>
                    
                    <form id="add-to-cart-form" class="mt-2">
                        <div class="row align-items-end g-3">
                            <div class="col-sm-4 col-md-3">
                                <label class="form-label text-uppercase font-weight-600 text-muted small" style="font-size: 0.75rem;">Quantity</label>
                                <input type="number" id="qty-input" value="1" min="1" class="form-control text-center" />
                            </div>
                            <div class="col-sm-8 col-md-4">
                                <button type="submit" class="btn-luxury w-100 py-3"><i class="fa-solid fa-bag-shopping me-2"></i> Add to Cart</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `,document.getElementById("add-to-cart-form").addEventListener("submit",i=>{i.preventDefault();const t=h();if(!t){p("Please login first to add items to cart.","error"),window.location.hash="#/login";return}const l=parseInt(document.getElementById("qty-input").value);let r=v();const o=r.find(d=>d.productId===a.productId&&d.userId===t.userId);o?o.quantity+=l:r.push({cartItemId:Date.now(),productId:a.productId,userId:t.userId,quantity:l,price:a.price,product:a}),w(r),p(`Added ${l}x ${a.productName} to your cart successfully!`,"success")})}function S(e){const s=h();if(!s){e.innerHTML='<div class="text-center py-5"><h2>Access Denied</h2><p>Please login to view your cart.</p><a href="#/login" class="btn-luxury mt-3">Sign In</a></div>';return}const a=v().filter(t=>t.userId===s.userId),i=a.reduce((t,l)=>t+l.price*l.quantity,0);e.innerHTML=`
        <div class="row mt-4 g-5">
            <div class="col-lg-8">
                <h1 class="brand-font mb-4"><i class="fa-solid fa-bag-shopping me-2"></i> Shopping Bag</h1>
                ${a.length>0?`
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
                                ${a.map(t=>`
                                    <tr>
                                        <td>
                                            <div class="d-flex align-items-center">
                                                <img src="${t.product.imagePath}" alt="${t.product.productName}" class="rounded border me-3" style="width: 70px; height: 70px; object-fit: cover;">
                                                <div>
                                                    <h5 class="mb-0 font-weight-600">${t.product.productName}</h5>
                                                    <small class="text-muted">${t.product.category}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td>฿${t.price.toLocaleString()}</td>
                                        <td>
                                            <div class="input-group" style="width: 120px;">
                                                <button class="btn btn-outline-secondary btn-sm adjust-qty-btn" data-id="${t.cartItemId}" data-action="dec">-</button>
                                                <input type="text" class="form-control text-center form-control-sm px-1" value="${t.quantity}" readonly>
                                                <button class="btn btn-outline-secondary btn-sm adjust-qty-btn" data-id="${t.cartItemId}" data-action="inc">+</button>
                                            </div>
                                        </td>
                                        <td class="font-weight-600">฿${(t.price*t.quantity).toLocaleString()}</td>
                                        <td>
                                            <button class="btn btn-sm btn-link text-danger remove-cart-btn" data-id="${t.cartItemId}"><i class="fa-solid fa-trash-can"></i></button>
                                        </td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>
                `:`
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
                        <span class="font-weight-600">฿${i.toLocaleString()}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Shipping</span>
                        <span class="text-success">Free Delivery</span>
                    </div>
                    <hr class="my-4">
                    <div class="d-flex justify-content-between mb-4">
                        <span class="h5 mb-0">Total</span>
                        <span class="h5 mb-0 font-weight-700" style="color: var(--primary);">฿${i.toLocaleString()}</span>
                    </div>
                    <button class="btn-luxury w-100 py-3" id="checkout-btn" ${a.length===0?"disabled":""}>Checkout Now</button>
                </div>
            </div>
        </div>
    `,e.querySelectorAll(".adjust-qty-btn").forEach(t=>{t.addEventListener("click",()=>{const l=parseInt(t.dataset.id),r=t.dataset.action;let o=v();const d=o.find(c=>c.cartItemId===l);d&&(r==="inc"?d.quantity++:r==="dec"&&d.quantity>1&&d.quantity--,w(o),S(e))})}),e.querySelectorAll(".remove-cart-btn").forEach(t=>{t.addEventListener("click",()=>{const l=parseInt(t.dataset.id);let r=v();r=r.filter(o=>o.cartItemId!==l),w(r),p("Item removed from your bag.","info"),S(e)})}),a.length>0&&e.querySelector("#checkout-btn").addEventListener("click",()=>{window.location.hash="#/checkout"})}function U(e){const s=h();if(!s){e.innerHTML=`
            <div class="text-center py-5">
                <h2>Access Denied</h2>
                <p>Please login to proceed to checkout.</p>
                <a href="#/login" class="btn-luxury mt-3 d-inline-block" style="text-decoration: none;">Sign In</a>
            </div>
        `;return}const a=v().filter(n=>n.userId===s.userId);if(a.length===0){window.location.hash="#/cart";return}const i=a.reduce((n,m)=>n+m.price*m.quantity,0);e.innerHTML=`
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
                                <li><strong>Amount:</strong> <span class="font-weight-700 text-primary" id="banking-transfer-amount">฿${i.toLocaleString()}</span></li>
                            </ul>
                        </div>
                    </form>
                </div>
            </div>

            <div class="col-lg-4">
                <div class="card border-0 shadow-sm rounded-4 p-4 bg-white mt-lg-5">
                    <h3 class="brand-font mb-4">Order Summary</h3>
                    
                    <div class="mb-4" style="max-height: 250px; overflow-y: auto;">
                        ${a.map(n=>`
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <div class="d-flex align-items-center">
                                    <img src="${n.product.imagePath}" alt="${n.product.productName}" class="rounded border me-2" style="width: 45px; height: 45px; object-fit: cover;">
                                    <div>
                                        <h6 class="mb-0 font-weight-600 text-truncate" style="max-width: 140px;">${n.product.productName}</h6>
                                        <small class="text-muted">Qty: ${n.quantity}</small>
                                    </div>
                                </div>
                                <span class="font-weight-600">฿${(n.price*n.quantity).toLocaleString()}</span>
                            </div>
                        `).join("")}
                    </div>
                    
                    <hr class="my-3">
                    
                    <div class="d-flex justify-content-between mb-2">
                        <span>Subtotal</span>
                        <span class="font-weight-600">฿${i.toLocaleString()}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Shipping</span>
                        <span class="font-weight-600" id="summary-shipping-fee">Free</span>
                    </div>
                    <hr class="my-3">
                    <div class="d-flex justify-content-between mb-4">
                        <span class="h5 mb-0">Total</span>
                        <span class="h5 mb-0 font-weight-700 text-primary" id="summary-total">฿${i.toLocaleString()}</span>
                    </div>
                    <button type="submit" form="checkout-form" class="btn-luxury w-100 py-3">Confirm and Place Order</button>
                </div>
            </div>
        </div>
    `;const t=e.querySelectorAll(".shipping-method-radio"),l=e.querySelector("#summary-shipping-fee"),r=e.querySelector("#summary-total"),o=e.querySelector("#banking-transfer-amount");function d(){let n=0;t.forEach(b=>{b.checked&&(n=parseInt(b.dataset.fee))}),l.textContent=n===0?"Free":`฿${n.toLocaleString()}`;const m=i+n;r.textContent=`฿${m.toLocaleString()}`,o&&(o.textContent=`฿${m.toLocaleString()}`)}t.forEach(n=>{n.addEventListener("change",d)});const c=e.querySelectorAll(".payment-method-radio"),f=e.querySelector("#qrCodeSection"),g=e.querySelector("#mobileBankingSection");c.forEach(n=>{n.addEventListener("change",()=>{e.querySelector("#pay-promptpay").checked?(f.style.display="block",g.style.display="none"):e.querySelector("#pay-mobile").checked?(f.style.display="none",g.style.display="block"):(f.style.display="none",g.style.display="none")})}),e.querySelector("#checkout-form").addEventListener("submit",n=>{n.preventDefault();const m=e.querySelector("#address").value;let b="Standard",x=0;t.forEach(u=>{u.checked&&(b=u.value,x=parseInt(u.dataset.fee))});let E="CashOnDelivery";c.forEach(u=>{u.checked&&(E=u.value)});const C="BK-"+Math.floor(1e5+Math.random()*9e5),B={orderId:C,userId:s.userId,orderDate:new Date().toLocaleString("en-GB"),shippingMethod:b,shippingFee:x,paymentMethod:E,shippingAddress:m,items:a.map(u=>({productName:u.product.productName,quantity:u.quantity,price:u.price,imagePath:u.product.imagePath})),totalAmount:i+x};let q=JSON.parse(localStorage.getItem("orders"))||[];q.push(B),localStorage.setItem("orders",JSON.stringify(q));let I=v();I=I.filter(u=>u.userId!==s.userId),w(I),p("Order placed successfully! Thank you for shopping with us.","success"),window.location.hash=`#/order-success?orderId=${C}`})}function _(e,s){const a=h();if(!a){e.innerHTML=`
            <div class="text-center py-5">
                <h2>Access Denied</h2>
                <p>Please login to view order details.</p>
                <a href="#/login" class="btn-luxury mt-3 d-inline-block" style="text-decoration: none;">Sign In</a>
            </div>
        `;return}const t=(JSON.parse(localStorage.getItem("orders"))||[]).find(r=>r.orderId===s&&r.userId===a.userId);if(!t){e.innerHTML=`
            <div class="text-center py-5">
                <h2>Order Not Found</h2>
                <p>We couldn't find the order details for the requested ID.</p>
                <a href="#/products" class="btn-luxury mt-3 d-inline-block" style="text-decoration: none;">Shop Products</a>
            </div>
        `;return}e.innerHTML=`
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
                        <p class="h5 font-weight-700 text-primary mb-0">#${t.orderId}</p>
                    </div>
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-muted font-weight-600 small mb-1">Order Date</h6>
                        <p class="mb-0 font-weight-600">${t.orderDate}</p>
                    </div>
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-muted font-weight-600 small mb-1">Shipping Method</h6>
                        <p class="mb-0 font-weight-600">${t.shippingMethod}</p>
                    </div>
                    <div class="col-sm-6">
                        <h6 class="text-uppercase text-muted font-weight-600 small mb-1">Payment Method</h6>
                        <p class="mb-0 font-weight-600">${t.paymentMethod}</p>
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
                            ${t.items.map(r=>`
                                <tr>
                                    <td>
                                        <div class="d-flex align-items-center">
                                            <img src="${r.imagePath}" alt="${r.productName}" class="rounded border me-3" style="width: 50px; height: 50px; object-fit: cover;">
                                            <span class="font-weight-600">${r.productName}</span>
                                        </div>
                                    </td>
                                    <td class="text-center font-weight-600">${r.quantity}</td>
                                    <td class="text-end font-weight-600">฿${r.price.toLocaleString()}</td>
                                    <td class="text-end font-weight-700">฿${(r.price*r.quantity).toLocaleString()}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>

                <hr class="my-4">

                <div class="row justify-content-end">
                    <div class="col-md-5">
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Shipping Fee:</span>
                            <span class="font-weight-600">${t.shippingFee===0?"Free":"฿"+t.shippingFee}</span>
                        </div>
                        <div class="d-flex justify-content-between h4 mb-0 pt-2 border-top">
                            <span class="font-weight-700">Total:</span>
                            <span class="font-weight-700 text-primary">฿${t.totalAmount.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center mt-5">
                <a href="#/products" class="btn-luxury py-3 px-5 d-inline-block text-center" style="text-decoration: none;"><i class="fa-solid fa-store me-2"></i> Continue Shopping</a>
                <button id="download-receipt-btn" class="btn btn-outline-success py-3 px-5 rounded-pill font-weight-600"><i class="fa-solid fa-file-pdf me-2"></i> Download Receipt (PDF)</button>
            </div>
        </div>
    `;const l=()=>new Promise(r=>{if(window.html2pdf){r(window.html2pdf);return}const o=document.createElement("script");o.src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js",o.onload=()=>r(window.html2pdf),document.head.appendChild(o)});document.getElementById("download-receipt-btn").addEventListener("click",async()=>{p("Generating PDF receipt...","info");const r=await l(),o=document.createElement("div");o.style.position="absolute",o.style.left="-9999px",o.style.top="-9999px",o.innerHTML=`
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
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">#${t.orderId}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Order Date / วันที่สั่งซื้อ:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${t.orderDate}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Customer Name / ผู้ซื้อ:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${a.name}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Email / อีเมล:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${a.email}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666; vertical-align: top;">Shipping Address / ที่อยู่จัดส่ง:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111; line-height: 1.4;">${t.shippingAddress}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Shipping Method / วิธีจัดส่ง:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${t.shippingMethod}</td>
                    </tr>
                    <tr>
                        <td style="padding: 4px 0; color: #666;">Payment Method / ช่องทางชำระเงิน:</td>
                        <td style="padding: 4px 0; font-weight: 600; color: #111;">${t.paymentMethod}</td>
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
                        ${t.items.map(c=>`
                            <tr style="border-bottom: 1px solid #eee;">
                                <td style="padding: 10px 0; font-weight: 600; color: #111;">${c.productName}</td>
                                <td style="padding: 10px 0; text-align: center; color: #555;">${c.quantity}</td>
                                <td style="padding: 10px 0; text-align: right; color: #555;">฿${c.price.toLocaleString()}</td>
                                <td style="padding: 10px 0; text-align: right; font-weight: 600; color: #111;">฿${(c.price*c.quantity).toLocaleString()}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>

                <!-- Totals -->
                <div style="width: 50%; margin-left: auto; font-size: 14px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 6px; color: #666;">
                        <span>Subtotal / ยอดรวมสินค้า:</span>
                        <span>฿${(t.totalAmount-t.shippingFee).toLocaleString()}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px; color: #666;">
                        <span>Shipping Fee / ค่าจัดส่ง:</span>
                        <span>${t.shippingFee===0?"Free / ฟรี":"฿"+t.shippingFee}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; border-top: 1px solid #ccc; padding-top: 10px; font-size: 18px; font-weight: 700; color: #b8926a;">
                        <span>Total / ยอดรวมสุทธิ:</span>
                        <span>฿${t.totalAmount.toLocaleString()}</span>
                    </div>
                </div>

                <!-- Footer message -->
                <div style="text-align: center; margin-top: 40px; border-top: 1px dashed #ccc; padding-top: 20px; font-size: 12px; color: #999;">
                    <p style="margin: 0;">Thank you for your support! / ขอบคุณที่ไว้วางใจให้เราบริการ</p>
                    <p style="margin: 5px 0 0;">Bliss Kiss Perfume & Luxury Cosmetics</p>
                </div>
            </div>
        `,document.body.appendChild(o);const d={margin:[15,15,15,15],filename:`BlissKiss_Receipt_${t.orderId}.pdf`,image:{type:"jpeg",quality:.98},html2canvas:{scale:2,useCORS:!0},jsPDF:{unit:"mm",format:"a4",orientation:"portrait"}};r().set(d).from(o.firstElementChild).save().then(()=>{document.body.removeChild(o),p("Receipt downloaded successfully.","success")}).catch(c=>{console.error(c),p("Failed to generate PDF.","error"),document.body.removeChild(o)})})}function M(e){const s=h();if(!s){e.innerHTML='<div class="text-center py-5"><h2>Access Denied</h2><p>Please login to view your profile.</p><a href="#/login" class="btn-luxury mt-3">Sign In</a></div>';return}e.innerHTML=`
        <div class="container my-5">
            <div class="profile-card-luxury">
                <!-- Profile Picture Section -->
                <div class="profile-avatar-wrapper">
                    <img src="${s.profilePicturePath?s.profilePicturePath.startsWith("data:")||s.profilePicturePath.startsWith("/")?s.profilePicturePath:"/"+s.profilePicturePath:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}" alt="Profile Picture" class="profile-avatar" />
                </div>

                <!-- User Information Meta -->
                <div class="profile-meta">
                    <h2>${s.name}</h2>
                    <p><i class="fa-regular fa-envelope me-1"></i> ${s.email}</p>
                </div>

                <!-- Upload Photo Form -->
                <div class="card p-4 border-0 bg-light rounded-4 mb-4 text-start mx-auto" style="max-width: 450px;">
                    <form id="profile-upload-form">
                        <div class="mb-3">
                            <label for="ProfilePic" class="form-label font-weight-600">Update Profile Picture</label>
                            <input type="file" id="ProfilePic" class="form-control" required />
                        </div>
                        <button type="submit" class="btn btn-primary w-100">Upload Image</button>
                    </form>
                </div>

                <!-- Logout Action Button -->
                <button class="btn-luxury-outline" id="logout-btn"><i class="fa-solid fa-arrow-right-from-bracket me-1"></i> Sign Out</button>
            </div>
        </div>
    `,document.getElementById("logout-btn").addEventListener("click",()=>{P(null),p("Signed out successfully.","info"),window.location.hash="#/login"}),document.getElementById("profile-upload-form").addEventListener("submit",a=>{a.preventDefault();const i=document.getElementById("ProfilePic");if(i.files.length>0){const t=new FileReader;t.onload=l=>{const r=l.target.result;let o=k();const d=o.find(c=>c.userId===s.userId);d&&(d.profilePicturePath=r,N(o),s.profilePicturePath=r,P(s),p("Profile picture uploaded successfully!","success"),M(e))},t.readAsDataURL(i.files[0])}})}function J(e){e.innerHTML=`
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-header">
                    <h2>Sign In</h2>
                    <p>Welcome back to Bliss Kiss. Please sign in to your account.</p>
                </div>

                <form id="login-form">
                    <div id="login-error" class="alert alert-danger text-center mb-3" style="display: none; font-size: 0.9rem; border-radius: 8px; padding: 10px;"></div>
                    <div class="auth-form-group">
                        <label for="login-email">Email Address</label>
                        <input type="email" id="login-email" class="form-control" placeholder="yourname@example.com" required />
                    </div>
                    
                    <div class="auth-form-group mt-3">
                        <label for="login-password">Password</label>
                        <input type="password" id="login-password" class="form-control" placeholder="••••••••" required />
                    </div>

                    <button type="submit" class="btn-luxury w-100 mt-4">Sign In</button>
                </form>

                <div class="text-center mt-4">
                    <p class="mb-0 text-muted small">Don't have an account? <a href="#/register" style="color: var(--primary); text-decoration: none; font-weight: 500;">Register Here</a></p>
                </div>
            </div>
        </div>
    `,document.getElementById("login-form").addEventListener("submit",s=>{s.preventDefault();const a=document.getElementById("login-error");a.style.display="none";const i=document.getElementById("login-email").value,t=document.getElementById("login-password").value,r=k().find(o=>o.email.toLowerCase()===i.toLowerCase()&&o.password===t);r?(P(r),p(`Welcome back, ${r.name}!`,"success"),r.isAdmin?window.location.hash="#/admin":window.location.hash="#/products"):(a.textContent="อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง",a.style.display="block")})}function z(e){e.innerHTML=`
        <div class="auth-container">
            <div class="auth-card" style="max-width: 520px;">
                <div class="auth-header">
                    <h2>Register</h2>
                    <p>Join Bliss Kiss today to explore our exclusive collections.</p>
                </div>

                <form id="register-form">
                    <div class="auth-form-group">
                        <label for="reg-name">Full Name</label>
                        <input type="text" id="reg-name" class="form-control" placeholder="John Doe" required />
                    </div>
                    
                    <div class="auth-form-group mt-3">
                        <label for="reg-email">Email Address</label>
                        <input type="email" id="reg-email" class="form-control" placeholder="yourname@example.com" required />
                    </div>
                    
                    <div class="auth-form-group mt-3">
                        <label for="reg-pass">Password</label>
                        <input type="password" id="reg-pass" class="form-control" placeholder="••••••••" required />
                    </div>
                    
                    <div class="auth-form-group mt-3">
                        <label for="reg-confirm">Confirm Password</label>
                        <input type="password" id="reg-confirm" class="form-control" placeholder="••••••••" required />
                    </div>
                    
                    <button type="submit" class="btn-luxury w-100 mt-4">Register</button>
                </form>

                <div class="text-center mt-4">
                    <p class="mb-0 text-muted small">Already have an account? <a href="#/login" style="color: var(--primary); text-decoration: none; font-weight: 500;">Sign In Here</a></p>
                </div>
            </div>
        </div>
    `,document.getElementById("register-form").addEventListener("submit",s=>{s.preventDefault();const a=document.getElementById("reg-name").value,i=document.getElementById("reg-email").value,t=document.getElementById("reg-pass").value,l=document.getElementById("reg-confirm").value;if(t!==l){p("Password confirmation does not match.","error");return}let r=k();if(r.some(d=>d.email.toLowerCase()===i.toLowerCase())){p("Email address is already registered.","error");return}const o={userId:Date.now(),name:a,email:i,password:t,isAdmin:!1,profilePicturePath:null};r.push(o),N(r),P(o),p("Registration completed successfully!","success"),window.location.hash="#/products"})}function K(e){e.innerHTML=`
        <div class="card p-5 border-0 shadow-sm rounded-4 bg-white mt-4">
            <h1 class="brand-font mb-4">Privacy Policy</h1>
            <p>Your privacy is important to us. This Privacy Policy covers how Bliss Kiss collects, uses, protects, and discloses your personal data when using our website.</p>
            <h3 class="brand-font mt-4">Data Collection</h3>
            <p>We only collect name, email address, and profile pictures which are simulated locally inside your browser's local storage database.</p>
            <h3 class="brand-font mt-4">Security</h3>
            <p>All data is kept locally on your machine and is never sent to external servers.</p>
        </div>
    `}function A(e){const s=h();if(!s||!s.isAdmin){e.innerHTML='<div class="text-center py-5"><h2>Access Denied</h2><p>You must be an administrator to view this page.</p><a href="#/login" class="btn-luxury mt-3">Sign In</a></div>';return}const a=y();e.innerHTML=`
        <div class="d-flex justify-content-between align-items-center mb-4 mt-4">
            <h1 class="brand-font mb-0"><i class="fa-solid fa-user-gear me-2"></i> Admin Panel</h1>
            <a href="#/admin/create" class="btn-luxury"><i class="fa-solid fa-plus me-1"></i> Add Product</a>
        </div>

        <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Description</th>
                            <th class="text-end">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${a.map(i=>`
                            <tr>
                                <td>
                                    <img src="${i.imagePath}" alt="${i.productName}" class="rounded border" style="width: 50px; height: 50px; object-fit: cover;">
                                </td>
                                <td class="font-weight-600">${i.productName}</td>
                                <td><span class="badge bg-light text-dark border px-2 py-1">${i.category}</span></td>
                                <td class="font-weight-600">฿${i.price.toLocaleString()}</td>
                                <td class="text-muted" style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                    ${i.description}
                                </td>
                                <td class="text-end">
                                    <a href="#/admin/edit/${i.productId}" class="btn btn-sm btn-outline-secondary me-2"><i class="fa-solid fa-pen-to-square me-1"></i> Edit</a>
                                    <button class="btn btn-sm btn-outline-danger delete-prod-btn" data-id="${i.productId}"><i class="fa-solid fa-trash-can me-1"></i> Delete</button>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `,e.querySelectorAll(".delete-prod-btn").forEach(i=>{i.addEventListener("click",()=>{const t=parseInt(i.dataset.id),l=y().find(d=>d.productId===t),r=l?l.productName:"Product";let o=y();o=o.filter(d=>d.productId!==t),L(o),p(`Product "${r}" deleted successfully.`,"info"),A(e)})})}function W(e){const s=h();if(!s||!s.isAdmin){e.innerHTML='<div class="text-center py-5"><h2>Access Denied</h2></div>';return}e.innerHTML=`
        <div class="row justify-content-center mt-4">
            <div class="col-md-8 col-lg-6">
                <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
                    <h2 class="brand-font mb-4"><i class="fa-solid fa-plus me-2"></i> Add New Product</h2>
                    
                    <form id="create-prod-form">
                        <div class="mb-3">
                            <label for="p-name" class="form-label">Product Name</label>
                            <input type="text" id="p-name" class="form-control" required placeholder="e.g. Dior Sauvage" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-cat" class="form-label">Category</label>
                            <input type="text" id="p-cat" class="form-control" required placeholder="e.g. Fragrance or Makeup" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-price" class="form-label">Price (฿)</label>
                            <input type="number" id="p-price" class="form-control" required placeholder="e.g. 3500" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-desc" class="form-label">Description</label>
                            <textarea id="p-desc" class="form-control" rows="3" required placeholder="Enter product descriptions..."></textarea>
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-image-file" class="form-label">Product Image</label>
                            <input type="file" id="p-image-file" class="form-control" accept="image/*" required />
                        </div>
                        
                        <div class="d-flex justify-content-end gap-2 mt-4">
                            <a href="#/admin" class="btn-luxury-outline py-2 px-3">Cancel</a>
                            <button type="submit" class="btn-luxury py-2 px-4">Create Product</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `,e.querySelector("#create-prod-form").addEventListener("submit",a=>{a.preventDefault();const i=document.getElementById("p-name").value,t=document.getElementById("p-cat").value,l=parseFloat(document.getElementById("p-price").value),r=document.getElementById("p-desc").value,o=document.getElementById("p-image-file"),d=c=>{let f=y();const g={productId:Date.now(),productName:i,category:t,price:l,description:r,imagePath:c};f.push(g),L(f),p("New product created successfully!","success"),window.location.hash="#/admin"};if(o.files.length>0){const c=new FileReader;c.onload=f=>{d(f.target.result)},c.readAsDataURL(o.files[0])}else d("/images/product1.png")})}function Q(e,s){const a=h();if(!a||!a.isAdmin){e.innerHTML='<div class="text-center py-5"><h2>Access Denied</h2></div>';return}const t=y().find(l=>l.productId===s);if(!t){e.innerHTML='<div class="text-center py-5"><h2>Product Not Found</h2><a href="#/admin" class="btn-luxury mt-3">Back to Panel</a></div>';return}e.innerHTML=`
        <div class="row justify-content-center mt-4">
            <div class="col-md-8 col-lg-6">
                <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
                    <h2 class="brand-font mb-4"><i class="fa-solid fa-pen-to-square me-2"></i> Edit Product</h2>
                    
                    <form id="edit-prod-form">
                        <div class="mb-3">
                            <label for="p-name" class="form-label">Product Name</label>
                            <input type="text" id="p-name" class="form-control" required value="${t.productName}" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-cat" class="form-label">Category</label>
                            <input type="text" id="p-cat" class="form-control" required value="${t.category}" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-price" class="form-label">Price (฿)</label>
                            <input type="number" id="p-price" class="form-control" required value="${t.price}" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-desc" class="form-label">Description</label>
                            <textarea id="p-desc" class="form-control" rows="3" required>${t.description}</textarea>
                        </div>
                        
                        <div class="mb-3">
                            <label class="form-label d-block">Current Product Image</label>
                            <img src="${t.imagePath}" alt="${t.productName}" class="img-thumbnail mb-2" style="max-width: 100px; max-height: 100px;" />
                            <label for="p-image-file" class="form-label d-block mt-2">Change Image (Optional)</label>
                            <input type="file" id="p-image-file" class="form-control" accept="image/*" />
                        </div>
                        
                        <div class="d-flex justify-content-end gap-2 mt-4">
                            <a href="#/admin" class="btn-luxury-outline py-2 px-3">Cancel</a>
                            <button type="submit" class="btn-luxury py-2 px-4">Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `,e.querySelector("#edit-prod-form").addEventListener("submit",l=>{l.preventDefault();const r=document.getElementById("p-name").value,o=document.getElementById("p-cat").value,d=parseFloat(document.getElementById("p-price").value),c=document.getElementById("p-desc").value,f=document.getElementById("p-image-file"),g=n=>{let m=y();const b=m.findIndex(x=>x.productId===s);b!==-1&&(m[b]={productId:s,productName:r,category:o,price:d,description:c,imagePath:n},L(m),p("Product changes saved successfully!","success"),window.location.hash="#/admin")};if(f.files.length>0){const n=new FileReader;n.onload=m=>{g(m.target.result)},n.readAsDataURL(f.files[0])}else g(t.imagePath)})}O();window.addEventListener("hashchange",D);window.addEventListener("DOMContentLoaded",()=>{D(),$()});document.getElementById("nav-logo").addEventListener("click",()=>{window.location.hash="#/"});function D(){const e=window.location.hash||"#/",s=document.getElementById("app");if(s)if(s.innerHTML="",s.className="fade-in-section",e==="#/")F(s);else if(e.startsWith("#/products"))H(s);else if(e.startsWith("#/product/details/")){const a=parseInt(e.replace("#/product/details/",""));R(s,a)}else if(e==="#/cart")S(s);else if(e==="#/checkout")U(s);else if(e.startsWith("#/order-success")){const i=new URLSearchParams(e.includes("?")?e.substring(e.indexOf("?")):"").get("orderId");_(s,i)}else if(e==="#/profile")M(s);else if(e==="#/login")J(s);else if(e==="#/register")z(s);else if(e==="#/privacy")K(s);else if(e==="#/admin")A(s);else if(e==="#/admin/create")W(s);else if(e.startsWith("#/admin/edit/")){const a=parseInt(e.replace("#/admin/edit/",""));Q(s,a)}else s.innerHTML='<div class="text-center py-5"><h2>Page Not Found</h2><a href="#/" class="btn-luxury mt-3">Back Home</a></div>'}
