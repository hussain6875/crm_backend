const nodemailer = require('nodemailer');
 async function sendResetEmail(recipientEmail,resetLink){
    
    const transporter = nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:'upcodecrmapp@gmail.com',//our app's email
            pass:'oiem ksyu bynh fgsl'//our app's password
        }
    })
    const mailOptions = {
        from :'upcodecrmapp@gmail.com',
        to:recipientEmail,//valid user's email
        subject:'Password Reset',
        text:`Click this link to reset your password: ${resetLink}`,
        html:`<p>Click <a href="${resetLink}">here</a> to reset your password.</p>`
    };
     let info = await transporter.sendMail(mailOptions);

}

module.exports = {sendResetEmail };
