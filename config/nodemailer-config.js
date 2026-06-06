const nodemailer = require('nodemailer');

const tranporter = nodemailer.createTransport({
    service : 'gmail',
    auth : {
        user : process.env.EMAIL,
        pass : process.env.APP_PASS
    }
})
module.exports = tranporter