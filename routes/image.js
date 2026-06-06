const express = require('express');
const route = express.Router();
const {imageUpload, deleteImage, pagination} = require('../controllers/imageControllers');
const adminMiddleware = require('../middlewares/admin-Middleware');
const authMiddleware = require('../middlewares/auth-middleware');
const imageMiddleware = require('../middlewares/image-middleware');
const {getAllImages} = require('../controllers/getAllImages');
route.post('/upload',authMiddleware,adminMiddleware, imageMiddleware.single('image'), imageUpload );
route.get('/getImages', authMiddleware, adminMiddleware,getAllImages )
route.delete('/deleted/:id', authMiddleware, adminMiddleware, deleteImage);
route.get('/pagination', authMiddleware, pagination)
module.exports = route;