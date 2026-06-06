const express = require('express');
const route = express.Router();
const adminMiddleware = require('../middlewares/admin-Middleware');
const authMiddleware = require('../middlewares/auth-middleware');
// const {uploadMultipleImageHelper} = require('../helpers/cloudinaryMultipleImgUpload');
const multipleImageUploadMiddleware = require('../middlewares/multipleImages-middleware');
const {multipleImageUploader} = require('../controllers/multipleImagesController');
route.post('/multipleImage',authMiddleware, adminMiddleware,multipleImageUploadMiddleware.array('images',5) ,multipleImageUploader );
module.exports = route;