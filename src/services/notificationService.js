const nodemailer = require("nodemailer");

class NotificationService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  async sendMail(to, subject, html) {
    return this.transporter.sendMail({
      from: `"MyStore" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html
    });
  }

  async orderCreated(userEmail, orderId, amount) {
    return this.sendMail(
      userEmail,
      "Order Placed 🎉",
      `<h3>Your order has been placed!</h3>
       <p>Order ID: <b>${orderId}</b></p>
       <p>Amount: ₹${amount}</p>`
    );
  }

  async paymentStatus(userEmail, orderId, status) {
    return this.sendMail(
      userEmail,
      `Payment ${status === "captured" ? "Success ✅" : "Failed ❌"}`,
      `<h3>Payment Status: ${status}</h3>
       <p>Order ID: <b>${orderId}</b></p>`
    );
  }
}

module.exports = new NotificationService();