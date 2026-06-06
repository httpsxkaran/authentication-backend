
function home(req, res){
    const {username, userID, role} = req.userInfo;
    return res.status(200).json({
        success : true,
        data : {
            username,
            userID,
            role
        }
    })   
}
module.exports = home;