const fs = require('fs');
const path = require('path');

const dirs = [
  'Assets/RK', 
  'Assets/Lifetide - RK - alltheimages', 
  'Assets/Chapter 6'
];
const targetDir = 'public/archive-stopmotion';

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

let allFiles = [];

for (const d of dirs) {
  if (fs.existsSync(d)) {
    const files = fs.readdirSync(d);
    for (const f of files) {
      if (f.match(/\.(jpg|jpeg|png)$/i)) {
         try {
           fs.copyFileSync(path.join(d, f), path.join(targetDir, f));
           allFiles.push('/archive-stopmotion/' + f);
         } catch (e) {}
      }
    }
  }
}

// deduplicate files array in case of same file names
allFiles = [...new Set(allFiles)];

const content = 'export const stopMotionImages = ' + JSON.stringify(allFiles, null, 2) + ';\n';
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/archiveImages.js', content);
