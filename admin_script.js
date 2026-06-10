document.addEventListener('DOMContentLoaded', () => {
    const adminLoginForm = document.getElementById('adminLoginForm');
    const adminUsernameInput = document.getElementById('adminUsername');
    const adminPasswordInput = document.getElementById('adminPassword');
    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');

    // Helper functions for validation
    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.style.display = 'none';
    }

    // Form submission
    adminLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        let valid = true;

        if (adminUsernameInput.value.trim() === "") {
            showError(adminUsernameInput, usernameError, "Please enter a valid username.");
            valid = false;
        } else {
            clearError(adminUsernameInput, usernameError);
        }

        if (adminPasswordInput.value === "") {
            showError(adminPasswordInput, passwordError, "Password cannot be empty.");
            valid = false;
        } else {
            clearError(adminPasswordInput, passwordError);
        }

        if (valid) {
            try {
                const response = await fetch('/api/admin-login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        username: adminUsernameInput.value,
                        password: adminPasswordInput.value
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    alert("Admin Login Successful!");
                    // window.location.href = 'admin_dashboard.html';
                } else {
                    alert(data.message || 'Admin login failed');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        }
    });
});