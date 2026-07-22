import { initLocalStorage } from './state.js';
import { renderNavbar } from './components/navbar.js';
import { renderHome } from './pages/home.js';
import { renderProducts, renderProductDetails } from './pages/products.js';
import { renderCart } from './pages/cart.js';
import { renderCheckout } from './pages/checkout.js';
import { renderOrderSuccess } from './pages/orderSuccess.js';
import { renderProfile } from './pages/profile.js';
import { renderLogin, renderRegister } from './pages/auth.js';
import { renderPrivacy } from './pages/privacy.js';
import { renderAdminDashboard, renderAdminCreate, renderAdminEdit } from './pages/admin.js';

// Initialize mock DB state
initLocalStorage();

// Router & Rendering Logic
window.addEventListener("hashchange", handleRouting);
window.addEventListener("DOMContentLoaded", () => {
    handleRouting();
    renderNavbar();
});

// Logo Home Link
document.getElementById("nav-logo").addEventListener("click", () => {
    window.location.hash = "#/";
});

function handleRouting() {
    const hash = window.location.hash || "#/";
    const appContainer = document.getElementById("app");
    if (!appContainer) return;
    
    appContainer.innerHTML = ""; // Clear content
    appContainer.className = "fade-in-section"; // Add animation

    if (hash === "#/") {
        renderHome(appContainer);
    } else if (hash.startsWith("#/products")) {
        renderProducts(appContainer);
    } else if (hash.startsWith("#/product/details/")) {
        const id = parseInt(hash.replace("#/product/details/", ""));
        renderProductDetails(appContainer, id);
    } else if (hash === "#/cart") {
        renderCart(appContainer);
    } else if (hash === "#/checkout") {
        renderCheckout(appContainer);
    } else if (hash.startsWith("#/order-success")) {
        const urlParams = new URLSearchParams(hash.includes("?") ? hash.substring(hash.indexOf("?")) : "");
        const orderId = urlParams.get("orderId");
        renderOrderSuccess(appContainer, orderId);
    } else if (hash === "#/profile") {
        renderProfile(appContainer);
    } else if (hash === "#/login") {
        renderLogin(appContainer);
    } else if (hash === "#/register") {
        renderRegister(appContainer);
    } else if (hash === "#/privacy") {
        renderPrivacy(appContainer);
    } else if (hash === "#/admin") {
        renderAdminDashboard(appContainer);
    } else if (hash === "#/admin/create") {
        renderAdminCreate(appContainer);
    } else if (hash.startsWith("#/admin/edit/")) {
        const id = parseInt(hash.replace("#/admin/edit/", ""));
        renderAdminEdit(appContainer, id);
    } else {
        appContainer.innerHTML = `<div class="text-center py-5"><h2>Page Not Found</h2><a href="#/" class="btn-luxury mt-3">Back Home</a></div>`;
    }
}
