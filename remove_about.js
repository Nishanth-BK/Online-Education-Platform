const fs = require('fs');
const path = require('path');

try {
    const aboutPath = path.join(__dirname, 'frontend', 'about.html');
    if (fs.existsSync(aboutPath)) {
        fs.unlinkSync(aboutPath);
        console.log('Deleted about.html');
    }

    const directoryPath = path.join(__dirname, 'frontend');
    const files = fs.readdirSync(directoryPath).filter(file => file.endsWith('.html'));

    const aboutLinkRegex = /<a href="about\.html">.*?<\/a>/ig;

    let updatedHTML = 0;
    for (const file of files) {
        const filePath = path.join(directoryPath, file);
        let content = fs.readFileSync(filePath, 'utf8');
        let changed = false;

        if (aboutLinkRegex.test(content)) {
            content = content.replace(aboutLinkRegex, '');
            changed = true;
        }

        if (changed) {
            fs.writeFileSync(filePath, content);
            updatedHTML++;
        }
    }
    console.log('Removed About Us links from ' + updatedHTML + ' files.');

    const scriptPath = path.join(__dirname, 'replace_sidebar.js');
    if (fs.existsSync(scriptPath)) {
        let scriptContent = fs.readFileSync(scriptPath, 'utf8');
        scriptContent = scriptContent.replace(aboutLinkRegex, '');
        fs.writeFileSync(scriptPath, scriptContent);
    }
} catch (error) {
    console.error('Error during cleanup:', error);
}
