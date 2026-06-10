document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');

    // Helper functions
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.style.display = 'none';
    }

    // Real-time validation
    confirmPasswordInput.addEventListener('input', () => {
        if (passwordInput.value === confirmPasswordInput.value) {
            clearError(confirmPasswordInput, confirmPasswordError);
        }
    });

    // Form submission
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        let valid = true;

        // Username validation
        if (usernameInput.value.length < 3) {
            showError(usernameInput, usernameError, "Username must be at least 3 characters.");
            valid = false;
        } else {
            clearError(usernameInput, usernameError);
        }

        // Email validation
        if (!isValidEmail(emailInput.value)) {
            showError(emailInput, emailError, "Please enter a valid email address.");
            valid = false;
        } else {
            clearError(emailInput, emailError);
        }

        // Password validation
        if (passwordInput.value.length < 6) {
            showError(passwordInput, passwordError, "Password must be at least 6 characters.");
            valid = false;
        } else {
            clearError(passwordInput, passwordError);
        }

        // Confirm Password validation
        if (passwordInput.value !== confirmPasswordInput.value) {
            showError(confirmPasswordInput, confirmPasswordError, "Passwords do not match.");
            valid = false;
        } else {
            clearError(confirmPasswordInput, confirmPasswordError);
        }

        if (valid) {
            try {
                const response = await fetch('/api/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        username: usernameInput.value,
                        email: emailInput.value,
                        password: passwordInput.value
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    alert('Account Created Successfully! Please login.');
                    window.location.href = 'login_page.html';
                } else {
                    alert(data.message || 'Registration failed');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        }
    });
});
