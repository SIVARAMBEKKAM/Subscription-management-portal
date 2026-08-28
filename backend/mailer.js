const nodemailer = require("nodemailer");
console.log("Using Brevo SMTP");
console.log("User:", process.env.BREVO_USER);
console.log("Pass exists:", !!process.env.BREVO_PASS);

const transporter = nodemailer.createTransport({

    host: "smtp-relay.brevo.com",

    port: 587,

    secure: false,

    auth: {

        user: process.env.BREVO_USER,

        pass: process.env.BREVO_PASS

    }

});

module.exports = transporter;