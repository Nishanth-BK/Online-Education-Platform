const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'frontend');
const files = fs.readdirSync(directoryPath).filter(file => file.endsWith('.html'));

const newSidebar = `<div class="side-bar">
   <div id="close-btn">
      <i class="fas fa-times"></i>
   </div>

   <div class="profile">
      <img src="images/pic-1.jpg" class="image" alt="">
      <h3 class="name" id="sidebarUserName">Guest</h3>
      <p class="role" id="sidebarUserRole">Not logged in</p>
      <a href="profile.html" class="btn" id="sidebarViewProfileBtn" style="display: none;">view profile</a>
   </div>

   <nav class="navbar">
      <a href="home.html"><i class="fas fa-home"></i><span>Home</span></a>
      <a href="courses.html"><i class="fas fa-book"></i><span>Courses</span></a>
      <a href="teachers.html"><i class="fas fa-chalkboard-teacher"></i><span>Teachers</span></a>
      <a href="#" id="sidebarDashboardLink" style="display: none;"><i class="fas fa-tachometer-alt"></i><span>Dashboard</span></a>
      
      <a href="contact.html"><i class="fas fa-envelope"></i><span>Contact</span></a>
      <a href="login.html" id="sidebarLoginLink"><i class="fas fa-sign-in-alt"></i><span>Login</span></a>
      <a href="register.html" id="sidebarRegisterLink"><i class="fas fa-user-plus"></i><span>Register</span></a>
      <a href="#" id="sidebarLogoutLink" style="display: none;"><i class="fas fa-sign-out-alt"></i><span>Logout</span></a>
   </nav>
</div>`;

const newFooter = `<footer class="footer">
   <p>&copy; 2026 <b>Vidya Learning Platform</b>. All Rights Reserved. Designed for Educational Excellence.</p>
</footer>`;

let updatedCount = 0;

for (const file of files) {
    const filePath = path.join(directoryPath, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    // Replace sidebar
    const sidebarRegex = /<div class="side-bar">[\s\S]*?<\/nav>\s*<\/div>/i;
    if (sidebarRegex.test(content)) {
        content = content.replace(sidebarRegex, newSidebar);
        changed = true;
    }

    // Replace footer
    const footerRegex = /<footer class="footer">[\s\S]*?<\/footer>/i;
    if (footerRegex.test(content)) {
        content = content.replace(footerRegex, newFooter);
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(filePath, content);
        updatedCount++;
    }
}

console.log('Updated ' + updatedCount + ' files.');
