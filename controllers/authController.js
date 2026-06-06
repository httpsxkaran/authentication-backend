const User = require('../model/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { findOne, findById } = require('../model/image');
const Image = require('../model/image');
async function register(req, res) {
    try {
        const { username, password, email, role } = req.body;
        const checkUserExists = await User.findOne({ $or: [{ username }, { email }] });
        if (checkUserExists) {
            return res.status(500).json({
                success: false,
                message: ` the username or email already exists`
            })
        }
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        const newUser = await User.create({
            username: username,
            role: role || 'user',
            password: hashPassword,
            email: email
        })
        return res.status(202).json({
            sucess: true,
            message: "The user is registered successfully",
            data: newUser
        })
    } catch (e) {
        return res.status(400).json({
            success: false,
            message: `Something went wrong try again`
        })
    }
}
async function login(req, res) {
    try {
        // console.log('1')
        const { username, password } = req.body;
        const ifUserExists = await User.findOne({ username });

        if (!ifUserExists) {
            return res.status(500).json({
                success: false,
                message: 'The user doesnt exist in the database'
            })
        }
        //  console.log('2');
        const checkPassword = await bcrypt.compare(password, ifUserExists.password);
        if (!checkPassword) {
            return res.status(500).json({
                success: false,
                message: 'the password you entered is wrong'
            })
        }
        const token = jwt.sign({
            username: ifUserExists.username,
            role: ifUserExists.role,
            userID: ifUserExists._id
        }, process.env.WEB_TOKEN, {
            expiresIn: '2m'
        })
        const refreshToken = jwt.sign({
             username: ifUserExists.username,
            role: ifUserExists.role,
            userID: ifUserExists._id,
        }, process.env.REFRESH_TOKEN,{
            expiresIn :'7d'
        })
        ifUserExists.refreshToken =refreshToken;
        await ifUserExists.save();
        return res.status(200).json({
            success: true,
            message: 'Logged in successfully !!',
            token,
            refreshToken
        })


    } catch (e) {
        console.log("error => ", e);
        return res.status(500).json({
            success: false,
            message: 'Something went wrong!!'
        })
    }
}
async function forgetPassword(req, res){
    try{
          const userID = req.userInfo.userID;
          
          const checkUserExists = await User.findById(userID);
          if(!checkUserExists){
            return res.status(500).json({
                success : false,
                message : `The user doesnt exist in out database`
            })
          }
          const {oldPassword, newPassword} = req.body;

          const checkPassword =  await bcrypt.compare(oldPassword, checkUserExists.password);
          if(!checkPassword){
            return res.status(500).json({
                success : false,
                message : `The password u entered is wrong cannot change the password`
            })
          }
          const salt = await bcrypt.genSalt(10);
          const hashNewPassword = await bcrypt.hash(newPassword, salt);
          checkUserExists.password = hashNewPassword;
          await checkUserExists.save();
          return res.status(200).json({
            success : true,
            message : `The password changed successfully !!`
          })
    }catch(e){
        return res.status(500).json({
            success : false,
            message : `Couldn't change the password`,
        })
    }
}

module.exports = {
    register, login, forgetPassword
}