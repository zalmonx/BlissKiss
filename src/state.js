import { renderNavbar } from './components/navbar.js';

// Seed initial products and user databases in localStorage if not already present
export const INITIAL_PRODUCTS = [
    {
        productId: 1,
        productName: "GRIS DIOR",
        description: "Charming & Sophisticated Fragrance. A scent that is mysterious, elegant, and awaken the beauty of every feeling.",
        price: 2450,
        category: "Fragrance",
        imagePath: "/images/สินค้า/louis-vuitton-spell-on-you--LP0212_PM1_Side view.jpg"
    },
    {
        productId: 2,
        productName: "OUD SPHAN",
        description: "Exquisite & Mysterious Oud. Deeply aromatic, rich wood notes blended with oriental warm spices.",
        price: 3450,
        category: "Fragrance",
        imagePath: "/images/สินค้า/louis-vuitton-city-of-stars---LP0282_PM1_Side view.jpg"
    },
    {
        productId: 3,
        productName: "ROSEVYRIA",
        description: "Elegant & Romantic Rose Notes. Freshly cut rose petals layered over soft white musk and light patchouli.",
        price: 2950,
        category: "Fragrance",
        imagePath: "/images/สินค้า/perfume-01m.jpg"
    },
    {
        productId: 8,
        productName: "Flower Know Palette",
        description: "Blue Eyeshadow Makeup Palette. Exquisite relief carving, highly pigmented mattes and sparkling shimmers.",
        price: 123,
        category: "Makeup",
        imagePath: "/images/th-11134207-81zti-mfmbdx917h8va8.jpg"
    }
];

export const INITIAL_USERS = [
    {
        userId: 1,
        name: "zalmonx",
        email: "jigsaw11791@gmail.com",
        password: "admin1234",
        isAdmin: true,
        profilePicturePath: "images/eac72886b78ee85fc5fafe2fa7ff3cb6.jpg"
    },
    {
        userId: 2,
        name: "chillguy",
        email: "chillguy@gmail.com",
        password: "password123",
        isAdmin: false,
        profilePicturePath: "images/dc884-17262004042678.06fe99d7.webp"
    }
];

export function initLocalStorage() {
    if (!localStorage.getItem("users")) {
        localStorage.setItem("users", JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem("products")) {
        localStorage.setItem("products", JSON.stringify(INITIAL_PRODUCTS));
    } else {
        // Migration: Update existing products with old broken paths
        try {
            let currentProducts = JSON.parse(localStorage.getItem("products"));
            if (currentProducts && Array.isArray(currentProducts)) {
                let updated = false;
                currentProducts.forEach(p => {
                    if (p.imagePath === "/images/product1.png") {
                        p.imagePath = "/images/สินค้า/louis-vuitton-spell-on-you--LP0212_PM1_Side view.jpg";
                        updated = true;
                    } else if (p.imagePath === "/images/product2.png") {
                        p.imagePath = "/images/สินค้า/louis-vuitton-city-of-stars---LP0282_PM1_Side view.jpg";
                        updated = true;
                    } else if (p.imagePath === "/images/product3.png") {
                        p.imagePath = "/images/สินค้า/perfume-01m.jpg";
                        updated = true;
                    }

                    // Also migrate any existing products with the old folder path in localStorage
                    if (p.imagePath && p.imagePath.includes("/images/น้ำหอม/")) {
                        p.imagePath = p.imagePath.replace("/images/น้ำหอม/", "/images/สินค้า/");
                        updated = true;
                    }
                });
                if (updated) {
                    localStorage.setItem("products", JSON.stringify(currentProducts));
                }
            }
        } catch (e) {
            console.error("Migration error: ", e);
        }
    }
    if (!localStorage.getItem("cart")) {
        localStorage.setItem("cart", JSON.stringify([]));
    }
}

// State Helper Functions
export function getUsers() { return JSON.parse(localStorage.getItem("users")); }
export function saveUsers(users) { localStorage.setItem("users", JSON.stringify(users)); }
export function getProducts() { return JSON.parse(localStorage.getItem("products")); }
export function saveProducts(products) { localStorage.setItem("products", JSON.stringify(products)); }
export function getCart() { return JSON.parse(localStorage.getItem("cart")); }
export function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderNavbar();
}
export function getCurrentUser() { return JSON.parse(sessionStorage.getItem("currentUser")) || null; }
export function setCurrentUser(user) {
    if (user) {
        sessionStorage.setItem("currentUser", JSON.stringify(user));
    } else {
        sessionStorage.removeItem("currentUser");
    }
    renderNavbar();
}

// Toast notification helper
export function showToast(msg, type = "success") {
    const toastContainer = document.getElementById("toast-container");
    const toastId = `toast-${Date.now()}`;
    const bgClass = type === "success" ? "bg-success" : type === "error" ? "bg-danger" : "bg-dark";
    const iconClass = type === "success" ? "fa-circle-check" : type === "error" ? "fa-circle-xmark" : "fa-circle-info";

    const toastHtml = `
        <div id="${toastId}" class="toast align-items-center text-white ${bgClass} border-0" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body">
                    <i class="fa-solid ${iconClass} me-2"></i> ${msg}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;

    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    const toastEl = document.getElementById(toastId);
    const bsToast = new bootstrap.Toast(toastEl, { delay: 3500 });
    bsToast.show();

    toastEl.addEventListener('hidden.bs.toast', () => {
        toastEl.remove();
    });
}
