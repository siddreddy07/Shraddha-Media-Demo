import { transporter } from "./transporter.js";

import dotenv from 'dotenv'
dotenv.config()


export async function sendOtpEmail(toEmail, otp) {
  const htmlContent = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Shraddha Media — Access Request Code</title>
    <style>
      body {
        background:#f6f7fb;
        margin:0;
        padding:24px;
        font-family:Inter,Segoe UI,Roboto,Arial,sans-serif;
        color:#111827;
      }
      .card {
        max-width:560px;
        margin:0 auto;
        background:#ffffff;
        border-radius:16px;
        box-shadow:0 8px 24px rgba(0,0,0,0.08);
        overflow:hidden;
      }
      /* Header with neutral Zinc-200 background */
      .header {
        background:#e5e7eb;
        padding:28px 16px;
        text-align:center;
      }
      .header img {
        max-height:60px;
        max-width:220px;
      }
      .content {
        padding:32px 28px;
        text-align:center;
      }
      h1 {
        font-size:22px;
        margin:8px 0 20px;
        color:#111827;
      }
      p {
        margin:0 0 16px;
        line-height:1.6;
        color:#374151;
      }
      .otp {
        font-size:32px;
        font-weight:700;
        letter-spacing:0.3em;
        text-align:center;
        color:#7a5515;
        background:#fdf8f3;
        border:2px dashed #7a5515;
        border-radius:12px;
        padding:20px;
        margin:28px auto;
        display:inline-block;
        min-width:260px;
      }
      .footer {
        margin-top:28px;
        border-top:1px solid #e5e7eb;
        padding:16px;
        text-align:center;
      }
      .muted {
        color:#6b7280;
        font-size:12px;
        line-height:1.4;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <!-- Brand header -->
      <div class="header">
        <img src="https://shraddhamedia.com/SM_about.png" alt="Shraddha Media Logo" />
      </div>
      <!-- Email content -->
      <div class="content">
        <h1>Access Request Code</h1>
        <p>
          The email <strong>${toEmail}</strong> is requesting access to the
          <strong>Shraddha Media Panel</strong>.
        </p>
        <p>
          If you want to approve this request, use the code below.<br>
          It expires in <strong>1 minute</strong>.
        </p>
        <div class="otp" role="text" aria-label="Your approval code">${otp}</div>
        <p>
          If you do not want to approve, simply ignore this email. No action will be taken.
        </p>
      </div>
      <!-- Footer -->
      <div class="footer">
        <p class="muted">Do not share this code. Only admins are authorized to use it.</p>
      </div>
    </div>
  </body>
</html>

`;


  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER,
    subject: "Your OTP Code",
    html: htmlContent,
  });

  console.log(`OTP sent to ${toEmail}`);
}
