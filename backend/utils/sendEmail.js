import nodemailer from 'nodemailer';

export const sendEmail = async (options) => {
  let transporter;

  // Use Ethereal for testing if no proper EMAIL_USER is defined in .env
  if (!process.env.EMAIL_USER) {
    console.log("No EMAIL_USER found in .env, creating ethereal test account...");
    let testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: testAccount.user, // generated ethereal user
        pass: testAccount.pass, // generated ethereal password
      },
    });
  } else {
    // Standard Gmail or other SMTP config
    transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'Gmail', // Default to Gmail
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  const mailOptions = {
    from: `"FSIS Admin" <${process.env.EMAIL_USER || 'admin@fsis.com'}>`,
    to: options.email,
    subject: options.subject,
    html: options.html,
  };

  const info = await transporter.sendMail(mailOptions);

  if (!process.env.EMAIL_USER) {
    console.log("Mock Email sent! Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } else {
    console.log("Email sent successfully: ", info.messageId);
  }
};
