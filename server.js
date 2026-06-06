require('dotenv').config()
const express = require('express');
const app = express();
const PORT = process.env.PORT;
const router = require('./routes/auth');
const homeRoute = require('./routes/home');
const connectToDB = require("./database/db");
const adminRoute = require('./routes/admin-route');
const imageRoute = require('./routes/image');
const refreshTokenRoute = require('./routes/refreshToken-route');
const multipleImageRoute = require('./routes/multipleImagesUpload-rouet');
const forgotPasswordRoute = require('./routes/forgottenPassword-route');
app.use(express.json());
app.use('/api/auth', router);
app.use('/api/', forgotPasswordRoute);
app.use('/api/auth/', refreshTokenRoute);
app.use('/api/auth/', homeRoute);
app.use('/api/auth/',adminRoute);
app.use('/api/auth/', imageRoute);
app.use('/api/upload',multipleImageRoute);
connectToDB();
app.listen(PORT, ()=>{
    console.log(`The serrver is live on the port ${PORT}`);
})
