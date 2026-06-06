

async function adminCheck(req, res, next){
       if(req.userInfo.role !== 'admin'){
        return res.status(500).json({
            success : false,
            message : 'access denied'
        })

       }
       next();
}
module.exports = adminCheck;