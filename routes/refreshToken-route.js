const express = require('express');
const refreshToken = require('../controllers/refresh-token');
const route = express.Router();

route.post('/refershToken', refreshToken );
module.exports = route;