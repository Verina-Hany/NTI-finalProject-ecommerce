const multer = require('multer');

const storage = multer.diskStorage({
    destination: 'uploads/',                                  
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname) 
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) return cb(null, true); 
    const err = new Error('only images are allowed');
    err.status = 400;
    cb(err);
};

module.exports = multer({ storage, fileFilter, limits: { fileSize: 2 * 1024 * 1024 } }); 