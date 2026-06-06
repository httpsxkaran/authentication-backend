const express = require('express');
const route = express.Router();
const {forgettenPassword} = require('../controllers/forgotPassword-controller');
const verifyOtp = require('../middlewares/verifyOtp-middleware');
const {newPassword} = require('../controllers/forgotPassword-controller');
route.post('/forgot-password',forgettenPassword);
route.post('/newPassword',verifyOtp, newPassword );
module.exports = route;