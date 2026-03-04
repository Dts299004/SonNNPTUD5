/**
 * mailHandler.js
 * Xử lý gửi email (Mail Handler)
 */

// Gửi email chào mừng người dùng mới
const sendWelcomeEmail = async (user) => {
    // TODO: Implement nodemailer or similar
    console.log(`[MailHandler] Welcome email sent to: ${user.email}`);
    return { success: true, message: `Email sent to ${user.email}` };
};

// Gửi email đặt lại mật khẩu
const sendResetPasswordEmail = async (email, resetToken) => {
    // TODO: Implement nodemailer or similar
    console.log(`[MailHandler] Reset password email sent to: ${email}`);
    return { success: true, message: `Reset email sent to ${email}` };
};

// Gửi email thông báo
const sendNotificationEmail = async (email, subject, body) => {
    // TODO: Implement nodemailer or similar
    console.log(`[MailHandler] Notification email sent to: ${email} | Subject: ${subject}`);
    return { success: true, message: `Notification sent to ${email}` };
};

module.exports = { sendWelcomeEmail, sendResetPasswordEmail, sendNotificationEmail };
