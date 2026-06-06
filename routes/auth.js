const express = require('express');
const {register, login, forgetPassword} = require('../controllers/authController');
const authMiddleware = require('../middlewares/auth-middleware');
const authLimiter = require('../middlewares/rate-Limiter-middleware');
const router = express.Router();

router.post('/register',authLimiter,register);
router.post('/login',authLimiter,login);
router.post('/changePassword', authMiddleware,forgetPassword)

module.exports = router;