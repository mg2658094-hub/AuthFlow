import { Resend } from "resend";
import "dotenv/config";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendOtpMail = async (email, otp) => {
  const { data, error } = await resend.emails.send({
    from: process.env.MAIL_FROM,
    to: email,
    subject: "Password Reset OTP - AuthFlow",
    html: `
      <h2>Password Reset</h2>
      <p>Your OTP is: <strong>${otp}</strong></p>
      <p>This OTP is valid for 10 minutes.</p>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  console.log("OTP email sent:", data.id);

  return data;
};
