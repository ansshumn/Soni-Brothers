const path = require('path');
const multer = require('multer');

// Destination folder: server/public/uploads (served via /uploads static route)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '..', 'public', 'uploads');
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Preserve original name with timestamp to avoid collisions
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    const safeName = file.originalname.replace(/[^a-zA-Z0-9\.\-\_]/g, '_');
    cb(null, `${timestamp}-${safeName}`);
  }
});

const upload = multer({ storage });

module.exports = upload;
