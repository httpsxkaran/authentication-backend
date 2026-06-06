const transporter = require('../config/nodemailer-config');

async function sendMail(to, subject, text){
         await transporter.sendMail({
            from : process.env.EMAIL,
            to,
            subject,
            text
         })
};
module.exports = sendMail;