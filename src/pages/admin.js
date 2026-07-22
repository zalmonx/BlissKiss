import { getCurrentUser, getProducts, saveProducts, showToast } from '../state.js';

export function renderAdminDashboard(container) {
    const user = getCurrentUser();
    if (!user || !user.isAdmin) {
        container.innerHTML = `<div class="text-center py-5"><h2>Access Denied</h2><p>You must be an administrator to view this page.</p><a href="#/login" class="btn-luxury mt-3">Sign In</a></div>`;
        return;
    }

    const products = getProducts();

    container.innerHTML = `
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
                        ${products.map(p => `
                            <tr>
                                <td>
                                    <img src="${p.imagePath}" alt="${p.productName}" class="rounded border" style="width: 50px; height: 50px; object-fit: cover;">
                                </td>
                                <td class="font-weight-600">${p.productName}</td>
                                <td><span class="badge bg-light text-dark border px-2 py-1">${p.category}</span></td>
                                <td class="font-weight-600">฿${p.price.toLocaleString()}</td>
                                <td class="text-muted" style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                    ${p.description}
                                </td>
                                <td class="text-end">
                                    <a href="#/admin/edit/${p.productId}" class="btn btn-sm btn-outline-secondary me-2"><i class="fa-solid fa-pen-to-square me-1"></i> Edit</a>
                                    <button class="btn btn-sm btn-outline-danger delete-prod-btn" data-id="${p.productId}"><i class="fa-solid fa-trash-can me-1"></i> Delete</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    // Bind deletes
    container.querySelectorAll(".delete-prod-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.id);
            const targetProd = getProducts().find(p => p.productId === id);
            const prodName = targetProd ? targetProd.productName : 'Product';

            let prods = getProducts();
            prods = prods.filter(p => p.productId !== id);
            saveProducts(prods);
            showToast(`Product "${prodName}" deleted successfully.`, "info");
            renderAdminDashboard(container);
        });
    });
}

export function renderAdminCreate(container) {
    const user = getCurrentUser();
    if (!user || !user.isAdmin) {
        container.innerHTML = `<div class="text-center py-5"><h2>Access Denied</h2></div>`;
        return;
    }

    container.innerHTML = `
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
    `;

    container.querySelector("#create-prod-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("p-name").value;
        const cat = document.getElementById("p-cat").value;
        const price = parseFloat(document.getElementById("p-price").value);
        const desc = document.getElementById("p-desc").value;
        const fileInput = document.getElementById("p-image-file");

        const addProduct = (imagePath) => {
            let prods = getProducts();
            const newProduct = {
                productId: Date.now(),
                productName: name,
                category: cat,
                price: price,
                description: desc,
                imagePath: imagePath
            };
            prods.push(newProduct);
            saveProducts(prods);
            showToast("New product created successfully!", "success");
            window.location.hash = "#/admin";
        };

        if (fileInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = (event) => {
                addProduct(event.target.result);
            };
            reader.readAsDataURL(fileInput.files[0]);
        } else {
            addProduct("/images/product1.png"); // fallback
        }
    });
}

export function renderAdminEdit(container, id) {
    const user = getCurrentUser();
    if (!user || !user.isAdmin) {
        container.innerHTML = `<div class="text-center py-5"><h2>Access Denied</h2></div>`;
        return;
    }

    const products = getProducts();
    const product = products.find(p => p.productId === id);
    if (!product) {
        container.innerHTML = `<div class="text-center py-5"><h2>Product Not Found</h2><a href="#/admin" class="btn-luxury mt-3">Back to Panel</a></div>`;
        return;
    }

    container.innerHTML = `
        <div class="row justify-content-center mt-4">
            <div class="col-md-8 col-lg-6">
                <div class="card border-0 shadow-sm rounded-4 p-4 bg-white">
                    <h2 class="brand-font mb-4"><i class="fa-solid fa-pen-to-square me-2"></i> Edit Product</h2>
                    
                    <form id="edit-prod-form">
                        <div class="mb-3">
                            <label for="p-name" class="form-label">Product Name</label>
                            <input type="text" id="p-name" class="form-control" required value="${product.productName}" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-cat" class="form-label">Category</label>
                            <input type="text" id="p-cat" class="form-control" required value="${product.category}" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-price" class="form-label">Price (฿)</label>
                            <input type="number" id="p-price" class="form-control" required value="${product.price}" />
                        </div>
                        
                        <div class="mb-3">
                            <label for="p-desc" class="form-label">Description</label>
                            <textarea id="p-desc" class="form-control" rows="3" required>${product.description}</textarea>
                        </div>
                        
                        <div class="mb-3">
                            <label class="form-label d-block">Current Product Image</label>
                            <img src="${product.imagePath}" alt="${product.productName}" class="img-thumbnail mb-2" style="max-width: 100px; max-height: 100px;" />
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
    `;

    container.querySelector("#edit-prod-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("p-name").value;
        const cat = document.getElementById("p-cat").value;
        const price = parseFloat(document.getElementById("p-price").value);
        const desc = document.getElementById("p-desc").value;
        const fileInput = document.getElementById("p-image-file");

        const updateProduct = (imagePath) => {
            let prods = getProducts();
            const prodIndex = prods.findIndex(p => p.productId === id);

            if (prodIndex !== -1) {
                prods[prodIndex] = {
                    productId: id,
                    productName: name,
                    category: cat,
                    price: price,
                    description: desc,
                    imagePath: imagePath
                };
                saveProducts(prods);
                showToast("Product changes saved successfully!", "success");
                window.location.hash = "#/admin";
            }
        };

        if (fileInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = (event) => {
                updateProduct(event.target.result);
            };
            reader.readAsDataURL(fileInput.files[0]);
        } else {
            updateProduct(product.imagePath); // keep existing image
        }
    });
}
