const jwt = require('jsonwebtoken');
const User = require('../model/user');

async function refreshToken(req, res){
     const {refreshToken} = req.body;
     if(!refreshToken){
        return res.status(401).json({
            success : false,
            message : 'Refresh Token Missing'
        })
     }
     try{
          const decode = jwt.verify(refreshToken, process.env.REFRESH_TOKEN);
          const user  = await User.findById(decode.userID);
          if(!user){
            return res.status(404).json({
                success : false,
                message : 'The user not found'
            })
          }
          if(user.refreshToken !== refreshToken){
            return res.status(403).json({
                success : false,
                message : 'The Refresh token is invalid'
            })
          }
          const newToken = jwt.sign({
             username: decode.username,
             userID : decode.userID,
             role : decode.role
          }, process.env.WEB_TOKEN,{
            expiresIn : '7d'
          })
          
          res.status(200).json({
            success : true,
            message : "refresh token created",
            newToken
          })
     }catch(e){
        return console.log("Error => ", e);
     }
}
module.exports = refreshToken;