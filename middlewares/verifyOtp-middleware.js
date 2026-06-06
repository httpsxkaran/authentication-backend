const User = require('../model/user');

async function verifyOtp(req, res, next) {
     try{
         const {email,otp} = req.body;
          
         if(!otp || !email){
            return res.status(401).json({
                success : false,
                message : 'Please enter the OTP and email'
            })
         }
         const user = await User.findOne({email});
           if(!user){
            return res.status(401).json({
                success : false,
                message : 'The email not found'
            })
         }
         if(otp !==user.otp){
                 return res.stauts(401).json({
                    success : false,
                    message : 'The otp is wrong!'
                 })
         }
         if(Date.now()>=user.otpExpiry){
            return res.status(401).json({
                success : false,
                message : 'The otp has been expired!'
            })
         }
        //  return res.status(200).json({
        //     success : true,
        //     message : 'The otp is verified!'
        //  })
         req.userInfo  = user;
         next();
     }  catch(e){
        console.log('Error => ', e);
     }  
}
module.exports = verifyOtp;