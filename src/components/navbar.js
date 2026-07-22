import { getCurrentUser, getCart } from '../state.js';

export function renderNavbar() {
    const navbarLinks = document.getElementById("navbar-links");
    const user = getCurrentUser();
    const currentHash = window.location.hash || "#/";

    // Calculate cart count (only if user is logged in, otherwise 0)
    let cartCount = 0;
    if (user) {
        const cart = getCart().filter(item => item.userId === user.userId);
        cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    let linksHtml = `
        <li class="nav-item">
            <a class="nav-link ${currentHash.startsWith("#/products") ? "active" : ""}" href="#/products">
                <i class="fa-solid fa-store me-1"></i> Products
            </a>
        </li>
        <li class="nav-item">
            <a class="nav-link ${currentHash === "#/cart" ? "active" : ""}" href="#/cart">
                <i class="fa-solid fa-cart-shopping me-1"></i> Cart
                ${cartCount > 0 ? `<span class="badge rounded-pill bg-danger ms-1" style="font-size: 0.75rem; vertical-align: middle;">${cartCount}</span>` : ""}
            </a>
        </li>
    `;

    if (user) {
        if (user.isAdmin) {
            linksHtml += `
                <li class="nav-item">
                    <a class="nav-link ${currentHash.startsWith("#/admin") ? "active" : ""}" href="#/admin">
                        <i class="fa-solid fa-user-gear me-1"></i> Admin Panel
                    </a>
                </li>
            `;
        }
        linksHtml += `
            <li class="nav-item">
                <a class="nav-link ${currentHash === "#/profile" ? "active" : ""}" href="#/profile">
                    <i class="fa-regular fa-user me-1"></i> Profile (${user.name})
                </a>
            </li>
        `;
    } else {
        linksHtml += `
            <li class="nav-item">
                <a class="nav-link ${currentHash === "#/login" ? "active" : ""}" href="#/login">
                    <i class="fa-solid fa-arrow-right-to-bracket me-1"></i> Sign In
                </a>
            </li>
        `;
    }

    navbarLinks.innerHTML = linksHtml;
}
