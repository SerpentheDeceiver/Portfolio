// Login Logic

// Hardcoded users (used for defaults if not in localStorage)
const DEFAULT_USERS = {
    'ganesh@gmail.com': '123456',
    '2301107026@ptuniv.edu.in': '123456'
};

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const forgotPasswordLink = document.getElementById('forgotPassword');

    // Initialize logic
    initUsers();

    // Login Form Submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        if (!validateInput(email, password)) {
            return;
        }

        setLoading(true);

        // Simulate network delay for realism
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (checkCredentials(email, password)) {
            // Set current user session
            localStorage.setItem('currentUser', email);

            showToast('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            showToast('Invalid email or password', 'error');
            setLoading(false);
        }
    });

    // Forgot Password / Change Password Simulation
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        if (!email) {
            showToast('Please enter your email first', 'error');
            return;
        }

        // Check if user exists before allowing "reset"
        const storedUsers = JSON.parse(localStorage.getItem('portfolio_users'));
        if (storedUsers && storedUsers[email]) {
            const newPass = prompt(`Reset Password for ${email}\n\nEnter new password:`);
            if (newPass && newPass.trim() !== "") {
                updatePassword(email, newPass);
                showToast('Password updated successfully! Please login.', 'success');
            }
        } else {
            showToast('User not found', 'error');
        }
    });
});

function initUsers() {
    if (!localStorage.getItem('portfolio_users')) {
        localStorage.setItem('portfolio_users', JSON.stringify(DEFAULT_USERS));
        console.log('Initialized default users');
    }
}

function checkCredentials(email, password) {
    const storedUsers = JSON.parse(localStorage.getItem('portfolio_users')) || DEFAULT_USERS;
    return storedUsers[email] === password;
}

function updatePassword(email, newPassword) {
    const storedUsers = JSON.parse(localStorage.getItem('portfolio_users')) || DEFAULT_USERS;
    storedUsers[email] = newPassword;
    localStorage.setItem('portfolio_users', JSON.stringify(storedUsers));
}

function validateInput(email, password) {
    if (!email || !password) {
        showToast('Please fill in all fields', 'error');
        return false;
    }
    return true;
}

function setLoading(isLoading) {
    const btn = document.getElementById('loginBtn');
    if (isLoading) {
        btn.classList.add('loading');
        btn.disabled = true;
    } else {
        btn.classList.remove('loading');
        btn.disabled = false;
    }
}

// Toast Notification System
function showToast(message, type = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';

    toast.innerHTML = `
        <i class="fas ${icon} toast-icon"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Remove after 3s
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
