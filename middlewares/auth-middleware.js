const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next){
    const header = req.headers.authorization;
    const token = header && header.split(" ")[1];
    if(!token){
        return res.status(500).json({
            success : false,
            message : `Please log in first!!`
        })
    }
    try{
        const decodeToken = jwt.verify(token, process.env.WEB_TOKEN);
        console.log(decodeToken);
        req.userInfo = decodeToken
        // res.status(200).json({
        //     success : true,
        //     message : `Congratulation you have successfully logged in!!`
        // })
        next();
        
    }
    catch(e){
        console.log(e);
          return res.status(500).json({
            success : false,
            message : `something went wrong`
          })
    }
}
module.exports = authMiddleware;