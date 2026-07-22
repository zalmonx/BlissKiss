import { getUsers, saveUsers, getCurrentUser, setCurrentUser, showToast } from '../state.js';

export function renderLogin(appContainer) {
    appContainer.innerHTML = `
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
    `;

    document.getElementById("login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Hide error message initially on new attempt
        const errorDiv = document.getElementById("login-error");
        errorDiv.style.display = "none";
        
        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        const users = getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

        if (user) {
            setCurrentUser(user);
            showToast(`Welcome back, ${user.name}!`, "success");
            if (user.isAdmin) {
                window.location.hash = "#/admin";
            } else {
                window.location.hash = "#/products";
            }
        } else {
            errorDiv.textContent = "อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง";
            errorDiv.style.display = "block";
        }
    });
}

export function renderRegister(appContainer) {
    appContainer.innerHTML = `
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
    `;

    document.getElementById("register-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value;
        const email = document.getElementById("reg-email").value;
        const pass = document.getElementById("reg-pass").value;
        const confirm = document.getElementById("reg-confirm").value;

        if (pass !== confirm) {
            showToast("Password confirmation does not match.", "error");
            return;
        }

        let users = getUsers();
        if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            showToast("Email address is already registered.", "error");
            return;
        }

        const newUser = {
            userId: Date.now(),
            name: name,
            email: email,
            password: pass,
            isAdmin: false,
            profilePicturePath: null
        };

        users.push(newUser);
        saveUsers(users);
        setCurrentUser(newUser);
        showToast("Registration completed successfully!", "success");
        window.location.hash = "#/products";
    });
}
