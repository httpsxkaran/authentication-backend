const express = require('express');
const {register, login, forgetPassword} = require('../controllers/authController');
const authMiddleware = require('../middlewares/auth-middleware');
const router = express.Router();

router.post('/register',register);
router.post('/login',login);
router.post('/changePassword', authMiddleware,forgetPassword)

module.exports = router;