export function renderPrivacy(container) {
    container.innerHTML = `
        <div class="card p-5 border-0 shadow-sm rounded-4 bg-white mt-4">
            <h1 class="brand-font mb-4">Privacy Policy</h1>
            <p>Your privacy is important to us. This Privacy Policy covers how Bliss Kiss collects, uses, protects, and discloses your personal data when using our website.</p>
            <h3 class="brand-font mt-4">Data Collection</h3>
            <p>We only collect name, email address, and profile pictures which are simulated locally inside your browser's local storage database.</p>
            <h3 class="brand-font mt-4">Security</h3>
            <p>All data is kept locally on your machine and is never sent to external servers.</p>
        </div>
    `;
}
