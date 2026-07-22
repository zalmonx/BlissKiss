import { getCurrentUser, setCurrentUser, getUsers, saveUsers, showToast } from '../state.js';

export function renderProfile(container) {
    const user = getCurrentUser();
    if (!user) {
        container.innerHTML = `<div class="text-center py-5"><h2>Access Denied</h2><p>Please login to view your profile.</p><a href="#/login" class="btn-luxury mt-3">Sign In</a></div>`;
        return;
    }

    container.innerHTML = `
        <div class="container my-5">
            <div class="profile-card-luxury">
                <!-- Profile Picture Section -->
                <div class="profile-avatar-wrapper">
                    <img src="${user.profilePicturePath ? (user.profilePicturePath.startsWith('data:') || user.profilePicturePath.startsWith('/') ? user.profilePicturePath : '/' + user.profilePicturePath) : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}" alt="Profile Picture" class="profile-avatar" />
                </div>

                <!-- User Information Meta -->
                <div class="profile-meta">
                    <h2>${user.name}</h2>
                    <p><i class="fa-regular fa-envelope me-1"></i> ${user.email}</p>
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
    `;

    document.getElementById("logout-btn").addEventListener("click", () => {
        setCurrentUser(null);
        showToast("Signed out successfully.", "info");
        window.location.hash = "#/login";
    });

    document.getElementById("profile-upload-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const fileInput = document.getElementById("ProfilePic");
        if (fileInput.files.length > 0) {
            // Simulated local upload: save base64
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64Url = event.target.result;
                // Update in storage
                let users = getUsers();
                const dbUser = users.find(u => u.userId === user.userId);
                if (dbUser) {
                    dbUser.profilePicturePath = base64Url;
                    saveUsers(users);
                    // Update current user
                    user.profilePicturePath = base64Url;
                    setCurrentUser(user);
                    showToast("Profile picture uploaded successfully!", "success");
                    renderProfile(container);
                }
            };
            reader.readAsDataURL(fileInput.files[0]);
        }
    });
}
