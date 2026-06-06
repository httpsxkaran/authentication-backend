const express = require('express');
const route = express.Router();
const authMiddleware = require('../middlewares/auth-middleware');
const adminMiddleware = require('../middlewares/admin-Middleware');
const adminController = require('../controllers/admin-controller');
route.get('/admin',authMiddleware, adminMiddleware, adminController);

module.exports = route;