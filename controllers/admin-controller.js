

async function admin(req, res){
    res.status(200).json({
        sucess : true,
        message : 'Welcome to the admin page'
    })
}

module.exports = admin;