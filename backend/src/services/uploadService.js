const fs = require('fs');
const path = require('path');

function ensureUploadDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function saveFile(file, category = 'general') {
  const uploadDir = path.join(__dirname, '..', 'uploads', category);
  ensureUploadDir(uploadDir);

  const fileName = `${Date.now()}-${file.originalname}`;
  const targetPath = path.join(uploadDir, fileName);
  fs.writeFileSync(targetPath, file.buffer);

  return `/uploads/${category}/${fileName}`;
}

module.exports = { saveFile };
