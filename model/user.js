const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        trim : true,
        unique : [true, ` the username should be unique`],
        minlength : 3,
        lowercase : true
    },
    email :{
        type : String,
        trim : true,
        unique : [true, `the email should be unique`],
        lowercase : true
    },
    password : {
        type : String,
        minlength : 6
    },
    role :{
        type : String,
        enum : ['user', 'admin'],
        default : 'user'
    },
    otp :{
        type : String
    },
    otpExpiry :{
        type : Date
    },
    refreshToken :{
        type : String,
        default : null
    }
});
module.exports = mongoose.model('User', userSchema);