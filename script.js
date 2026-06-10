document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    // Helper functions for validation
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function isValidPassword(password) {
        return password.length >= 6;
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
    emailInput.addEventListener('input', () => {
        if (isValidEmail(emailInput.value)) {
            clearError(emailInput, emailError);
        }
    });

    passwordInput.addEventListener('input', () => {
        if (isValidPassword(passwordInput.value)) {
            clearError(passwordInput, passwordError);
        }
    });

    // Form submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        let valid = true;

        if (!isValidEmail(emailInput.value)) {
            showError(emailInput, emailError, "Please enter a valid email address.");
            valid = false;
        } else {
            clearError(emailInput, emailError);
        }

        if (!isValidPassword(passwordInput.value)) {
            showError(passwordInput, passwordError, "Password must be at least 6 characters.");
            valid = false;
        } else {
            clearError(passwordInput, passwordError);
        }

        if (valid) {
            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: emailInput.value,
                        password: passwordInput.value
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    alert('Login Successful!');
                    // window.location.href = 'dashboard.html'; // Redirect to dashboard
                } else {
                    alert(data.message || 'Login failed');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        }
    });
});