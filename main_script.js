document.addEventListener('DOMContentLoaded', () => {
    const userLoginBtn = document.getElementById('userLoginBtn');
    const adminLoginBtn = document.getElementById('adminLoginBtn');

    if (userLoginBtn) {
        userLoginBtn.addEventListener('click', () => {
            window.location.href = 'login_page.html';
        });
    }

    if (adminLoginBtn) {
        adminLoginBtn.addEventListener('click', () => {
            window.location.href = 'admin_login_page.html';
        });
    }
});