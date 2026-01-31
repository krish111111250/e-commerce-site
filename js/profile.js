// Profile page functionality
document.addEventListener('DOMContentLoaded', function () {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    // Display user information
    displayUserProfile();

    // Handle profile form submission
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', updateProfile);
    }

    // Setup ID document upload handlers
    setupIdDocumentHandlers();
});

// Create notification function
function showNotification(message, type = 'success') {
    // Remove any existing notification
    const existingNotif = document.querySelector('.custom-notification');
    if (existingNotif) {
        existingNotif.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `custom-notification alert alert-${type === 'success' ? 'success' : 'danger'}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease-out;
    `;
    notification.innerHTML = `
        <strong>${type === 'success' ? '✓' : '✗'}</strong> ${message}
    `;

    // Add animation keyframes if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}


// Display user profile information
function displayUserProfile() {
    // Get user data from localStorage
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
        return;
    }

    // Update profile header
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    const profileMemberSince = document.getElementById('profile-member-since');

    if (profileName) profileName.textContent = user.name;
    if (profileEmail) profileEmail.textContent = user.email;

    // Format registration date if available
    const registeredDate = user.registeredDate ? new Date(user.registeredDate) : new Date();
    if (profileMemberSince) {
        profileMemberSince.textContent = `Member since: ${registeredDate.toLocaleDateString()}`;
    }

    // Update form fields
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    if (nameInput) nameInput.value = user.name;
    if (emailInput) emailInput.value = user.email;

    // Set additional profile data if available
    const phoneInput = document.getElementById('phone');
    const addressInput = document.getElementById('address');

    if (phoneInput && user.phone) phoneInput.value = user.phone;
    if (addressInput && user.address) addressInput.value = user.address;

    // Load ID document data if available
    const panInput = document.getElementById('pan-number');
    const aadharInput = document.getElementById('aadhar-number');
    const passportInput = document.getElementById('passport-number');

    if (panInput && user.panNumber) panInput.value = user.panNumber;
    if (aadharInput && user.aadharNumber) aadharInput.value = user.aadharNumber;
    if (passportInput && user.passportNumber) passportInput.value = user.passportNumber;

    // Load saved images if available
    loadSavedImages();
}

// Update profile information
async function updateProfile(e) {
    e.preventDefault();

    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const panNumber = document.getElementById('pan-number')?.value || '';
    const aadharNumber = document.getElementById('aadhar-number')?.value || '';
    const passportNumber = document.getElementById('passport-number')?.value || '';

    try {
        // Get current user data
        const user = JSON.parse(localStorage.getItem('user'));

        // Update user data
        const updatedUser = {
            ...user,
            phone,
            address,
            panNumber,
            aadharNumber,
            passportNumber
        };

        // Save updated user data to localStorage
        localStorage.setItem('user', JSON.stringify(updatedUser));

        // Show success message
        showNotification('Profile updated successfully!', 'success');

        // Refresh profile display
        displayUserProfile();

    } catch (err) {
        console.error('Error updating profile:', err);
        showNotification('Failed to update profile. Please try again.', 'error');
    }
}

// Setup ID document upload handlers
function setupIdDocumentHandlers() {
    // Setup file input change handlers
    setupFileUpload('pan-upload', 'pan-preview', 'pan-image');
    setupFileUpload('aadhar-upload', 'aadhar-preview', 'aadhar-image');
    setupFileUpload('passport-upload', 'passport-preview', 'passport-image');

    // Setup remove button handlers
    setupRemoveButton('remove-pan', 'pan-preview', 'pan-image', 'pan-upload');
    setupRemoveButton('remove-aadhar', 'aadhar-preview', 'aadhar-image', 'aadhar-upload');
    setupRemoveButton('remove-passport', 'passport-preview', 'passport-image', 'passport-upload');
}

// Setup file upload handler
function setupFileUpload(inputId, previewId, storageKey) {
    const fileInput = document.getElementById(inputId);
    const previewContainer = document.getElementById(previewId);

    if (!fileInput || !previewContainer) return;

    fileInput.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (!file) return;

        // Check file type
        if (!file.type.match('image.*')) {
            showNotification('Please select an image file', 'error');
            return;
        }

        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            showNotification('File size should not exceed 5MB', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = function (e) {
            // Save image to localStorage
            localStorage.setItem(storageKey, e.target.result);

            // Display preview
            displayImagePreview(previewContainer, e.target.result);

            // Show the preview container
            previewContainer.classList.remove('d-none');
        };

        reader.readAsDataURL(file);
    });
}

// Display image preview
function displayImagePreview(container, imageData) {
    // Clear previous content
    container.innerHTML = '';

    // Create image element
    const img = document.createElement('img');
    img.src = imageData;
    img.className = 'img-fluid rounded';
    img.style.maxHeight = '200px';

    // Add image to container
    container.appendChild(img);
}

// Setup remove button handler
function setupRemoveButton(buttonId, previewId, storageKey, uploadId) {
    const removeButton = document.getElementById(buttonId);
    const previewContainer = document.getElementById(previewId);
    const fileInput = document.getElementById(uploadId);

    if (!removeButton || !previewContainer || !fileInput) return;

    removeButton.addEventListener('click', function () {
        // Remove image from localStorage
        localStorage.removeItem(storageKey);

        // Clear preview
        previewContainer.innerHTML = '';
        previewContainer.classList.add('d-none');

        // Reset file input
        fileInput.value = '';
    });
}

// Load saved images from localStorage
function loadSavedImages() {
    loadSavedImage('pan-preview', 'pan-image');
    loadSavedImage('aadhar-preview', 'aadhar-image');
    loadSavedImage('passport-preview', 'passport-image');
}

// Load a saved image from localStorage
function loadSavedImage(previewId, storageKey) {
    const previewContainer = document.getElementById(previewId);
    if (!previewContainer) return;

    const imageData = localStorage.getItem(storageKey);
    if (imageData) {
        displayImagePreview(previewContainer, imageData);
        previewContainer.classList.remove('d-none');
    } else {
        previewContainer.classList.add('d-none');
    }
}