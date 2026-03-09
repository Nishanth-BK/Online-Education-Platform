const fs = require('fs');
const path = require('path');
const scriptPath = path.join(__dirname, 'frontend', 'js', 'script.js');

const globalNavScript = `
// ✅ Global Navigation Auth Update
document.addEventListener("DOMContentLoaded", () => {
    const globalToken = localStorage.getItem('token');
    const globalUser = globalToken ? JSON.parse(localStorage.getItem('user') || 'null') : null;

    function updateGlobalNav() {
        // Find elements
        const dashLink = document.getElementById('sidebarDashboardLink');
        const loginLink = document.getElementById('sidebarLoginLink');
        const regLink = document.getElementById('sidebarRegisterLink');
        const outLink = document.getElementById('sidebarLogoutLink');
        const sideName = document.getElementById('sidebarUserName');
        const sideRole = document.getElementById('sidebarUserRole');
        const sideProfBtn = document.getElementById('sidebarViewProfileBtn');

        if (globalToken && globalUser) {
            if(sideName) sideName.textContent = globalUser.name;
            if(sideRole) sideRole.textContent = globalUser.role.charAt(0).toUpperCase() + globalUser.role.slice(1);
            if(sideProfBtn) sideProfBtn.style.display = 'block';

            if(loginLink) loginLink.style.display = 'none';
            if(regLink) regLink.style.display = 'none';
            if(outLink) {
                outLink.style.display = 'block';
                outLink.onclick = (e) => {
                    e.preventDefault();
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = 'login.html';
                };
            }
            if (dashLink) {
                dashLink.style.display = 'block';
                dashLink.href = globalUser.role === 'student' ? 'student-dashboard.html' : 'tutor-dashboard.html';
            }
        } else {
            // Not logged in
            if(sideName) sideName.textContent = 'Guest';
            if(sideRole) sideRole.textContent = 'Not logged in';
            if(sideProfBtn) sideProfBtn.style.display = 'none';
            if(loginLink) loginLink.style.display = 'block';
            if(regLink) regLink.style.display = 'block';
            if(outLink) outLink.style.display = 'none';
            if(dashLink) dashLink.style.display = 'none';
        }
    }
    
    // Call it globally
    updateGlobalNav();
});
`;

fs.appendFileSync(scriptPath, globalNavScript);
console.log('Successfully appended uniform global nav to script.js');
