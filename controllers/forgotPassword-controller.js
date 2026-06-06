const generateOTP = require('../utils/otpGenerator');
const User = require('../model/user');
const sendMail = require('../utils/sendMail');
const bcrypt = require('bcrypt');
async function forgettenPassword(req, res) {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'The user doesnt exists'
            })
        }
        const OTP = generateOTP();
        user.otp = OTP;
        user.otpExpiry = Date.now() + 5 * 60 * 1000;
        await user.save();
        await sendMail(user.email, "Password reset OTP", `Your OTP is ${OTP}`)
        return res.status(200).json({
            success: true,
            message: 'OTP sent'
        })
    } catch (e) {
        console.log('Something went wrong in your forgottern password file', e);
    }
}
async function newPassword(req, res) {
    try {
        const { newPassword } = req.body;
        if (!newPassword) {
            return res.stauts(401).json({
                success: false,
                message: 'Please enter a newPassword First'
            })
        }
        const hashPassword = await bcrypt.hash(newPassword, 10);
        req.userInfo.password = hashPassword;
        req.userInfo.otp = undefined;
        req.userInfo.otpExpiry = undefined;
        await req.userInfo.save();
        return res.status(200).json({
            success: true,
            message: 'The passwod has been reset'
        })
    } catch (e) {
          console.log('Error->', e);
    }
}
module.exports = {
    forgettenPassword, newPassword
};