const notificationService = require("../services/notificationService");

const sendContact = async (req, res, next) => {
    try{
  const { name, email, message } = req.body;
  if (!name || !email || !message)
    return res.status(400).json({ message: "All fields required" });

  await notificationService.sendMail(
    process.env.ADMIN_EMAIL,
    "New Contact Form Request 📩",
    `<h3>New Contact Query</h3>
     <p><b>Name:</b> ${name}</p>
     <p><b>Email:</b> ${email}</p>
     <p><b>Message:</b> ${message}</p>`
  );

  res.json({ success: true, message: "Message sent successfully ✅" });
} catch (err) { next(err); }
};

module.exports = { sendContact };