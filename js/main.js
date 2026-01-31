// Main JavaScript file for EasyHome website

// Handle authentication state across the site
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    
    // Get navigation elements
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const profileBtn = document.getElementById('profile-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const logoutLink = document.getElementById('logout-link');
    
    // Update UI based on authentication state
    if (token) {
        // User is logged in
        if (profileBtn) profileBtn.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        if (loginBtn) loginBtn.style.display = 'none';
        if (signupBtn) signupBtn.style.display = 'none';
        
        // Get user data
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.name) {
            // Update any user-specific elements
            const userNameElements = document.querySelectorAll('.user-name');
            userNameElements.forEach(el => {
                el.textContent = user.name;
            });
        }
    } else {
        // User is not logged in
        if (profileBtn) profileBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (signupBtn) signupBtn.style.display = 'inline-block';
    }
    
    // Add logout functionality to all logout buttons/links
    const addLogoutHandler = (element) => {
        if (element) {
            element.addEventListener('click', function(e) {
                e.preventDefault();
                // Clear authentication data
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                
                // Show logout message
                alert('You have been logged out successfully');
                
                // Redirect to home page
                window.location.href = 'index.html';
            });
        }
    };
    
    // Add handlers to logout elements
    addLogoutHandler(logoutBtn);
    addLogoutHandler(logoutLink);
});