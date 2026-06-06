const express = require('express');
const router = express.Router();
const homeController = require('../controllers/home-controller');
const authMiddleware = require('../middlewares/auth-middleware');

router.get('/home', authMiddleware, homeController);
module.exports = router;