import { getProducts, getCurrentUser, getCart, saveCart, showToast } from '../state.js';

export function renderProducts(container) {
    let products = getProducts();

    container.innerHTML = `
        <div class="row mb-5 mt-4">
            <div class="col-12">
                <h1 class="brand-font mb-4 text-left">Our Product</h1>
            </div>
        </div>

        <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 justify-content-center">
            ${products.length > 0 ? products.map(p => `
                <div class="col" style="max-width: 340px;">
                    <div class="card-luxury" style="text-align: center; cursor: pointer;"
                     onclick="window.location.hash='#/product/details/${p.productId}'">
                        <div class="card-img-wrapper">
                            <img class="card-img-top" src="${p.imagePath}" alt="${p.productName}"/>
                        </div>
                        <div class="card-body">
                            <h2 class="card-title" style="text-align: left;">${p.productName}</h2>
                            <p class="card-desc" style="text-align: left; line-height: 1.2;">${p.description.substring(0, 75)}...</p>
                            <p class="card-price" style="text-align: left;">฿${p.price.toLocaleString()}</p>
                            <a href="#/product/details/${p.productId}" class="btn-luxury w-100">View Details</a>
                        </div>
                    </div>
                </div>
            `).join('') : `
                <div class="col-12 text-center py-5">
                    <p class="text-muted">No products found.</p>
                </div>
            `}
        </div>
    `;
}

export function renderProductDetails(container, id) {
    const product = getProducts().find(p => p.productId === id);
    if (!product) {
        container.innerHTML = `<div class="text-center py-5"><h2>Product Not Found</h2><a href="#/products" class="btn-luxury mt-3">Back to Catalog</a></div>`;
        return;
    }

    container.innerHTML = `
        <div class="container my-5">
            <div class="row g-5 align-items-center">
                <!-- Left Column: Product Image -->
                <div class="col-md-5">
                    <div class="shadow-sm rounded-4 overflow-hidden border bg-white p-3">
                        <img src="${product.imagePath}" alt="${product.productName}" class="img-fluid w-100 rounded-3" style="object-fit: cover; max-height: 480px;" />
                    </div>
                </div>
                
                <!-- Right Column: Product Details & Form -->
                <div class="col-md-7">
                    <nav aria-label="breadcrumb" class="mb-3">
                        <ol class="breadcrumb bg-transparent p-0 mb-0">
                            <li class="breadcrumb-item"><a href="#/">Home</a></li>
                            <li class="breadcrumb-item"><a href="#/products">Products</a></li>
                            <li class="breadcrumb-item active text-muted" aria-current="page">${product.productName}</li>
                        </ol>
                    </nav>
                    
                    <h1 class="brand-font display-4 mb-2" style="font-size: 2.8rem;">${product.productName}</h1>
                    <p class="text-uppercase tracking-wider text-muted small mb-4" style="letter-spacing: 0.1em;">Category: ${product.category}</p>
                    
                    <h3 class="mb-4 font-weight-700" style="color: var(--primary); font-family: var(--font-body); font-size: 1.8rem;">฿${product.price.toLocaleString()}</h3>
                    
                    <div class="border-top border-bottom py-4 mb-4">
                        <h5 class="text-uppercase small font-weight-600 text-muted mb-2">Description</h5>
                        <p class="mb-0 text-secondary" style="font-size: 0.95rem; line-height: 1.7;">${product.description}</p>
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
    `;

    document.getElementById("add-to-cart-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const user = getCurrentUser();
        if (!user) {
            showToast("Please login first to add items to cart.", "error");
            window.location.hash = "#/login";
            return;
        }

        const qty = parseInt(document.getElementById("qty-input").value);
        let cart = getCart();

        const existingItem = cart.find(item => item.productId === product.productId && item.userId === user.userId);
        if (existingItem) {
            existingItem.quantity += qty;
        } else {
            cart.push({
                cartItemId: Date.now(),
                productId: product.productId,
                userId: user.userId,
                quantity: qty,
                price: product.price,
                product: product // nested product details
            });
        }

        saveCart(cart);
        showToast(`Added ${qty}x ${product.productName} to your cart successfully!`, "success");
    });
}
