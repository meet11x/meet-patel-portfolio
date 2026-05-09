import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Generate HTML email for you (the admin)
const generateAdminEmailHtml = (name: string, email: string, project: string, date: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Client Inquiry</title>
  <style>
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #e2e8f0; background-color: #020205; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
    .glass-card { background: rgba(30, 41, 59, 0.7); backdrop-filter: blur(16px); border: 1px solid rgba(6, 182, 212, 0.2); border-radius: 16px; padding: 32px; box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1); }
    .header { text-align: center; margin-bottom: 30px; }
    .title { color: #fff; font-size: 24px; font-weight: 700; margin: 0; }
    .subtitle { color: #94a3b8; font-size: 14px; margin-top: 8px; }
    .gradient-text { background: linear-gradient(to right, #06b6d4, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .field { margin-bottom: 24px; }
    .field-label { font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #06b6d4; margin-bottom: 8px; font-weight: 600; }
    .field-value { background: rgba(15, 23, 42, 0.6); border-radius: 8px; padding: 16px; color: #f8fafc; font-size: 15px; border: 1px solid rgba(255, 255, 255, 0.05); }
    .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #64748b; }
  </style>
</head>
<body>
  <div class="container">
    <div class="glass-card">
      <div class="header">
        <h1 class="title">New <span class="gradient-text">Inquiry</span></h1>
        <p class="subtitle">You have received a new message from your portfolio.</p>
      </div>
      
      <div class="field">
        <div class="field-label">Sender Details</div>
        <div class="field-value">
          <strong>Name:</strong> ${name}<br/>
          <strong>Email:</strong> <a href="mailto:${email}" style="color: #3b82f6; text-decoration: none;">${email}</a>
        </div>
      </div>
      
      <div class="field">
        <div class="field-label">Project Details</div>
        <div class="field-value" style="white-space: pre-wrap;">${project}</div>
      </div>
      
      <div class="footer" style="color:"#fff">
        Submitted on ${date}
      </div>
    </div>
  </div>
</body>
</html>
`;

// Generate HTML email for the user (auto-reply)
const generateUserEmailHtml = (name: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thanks for reaching out!</title>
  <style>
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #e2e8f0; background-color: #020205; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
    .glass-card { background: rgba(30, 41, 59, 0.7); backdrop-filter: blur(16px); border: 1px solid rgba(6, 182, 212, 0.2); border-radius: 16px; padding: 32px; box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1); }
    .header { text-align: center; margin-bottom: 30px; }
    .title { color: #fff; font-size: 24px; font-weight: 700; margin: 0; }
    .gradient-text { background: linear-gradient(to right, #06b6d4, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .content { background: rgba(15, 23, 42, 0.6); border-radius: 8px; padding: 24px; color: #f8fafc; font-size: 15px; border: 1px solid rgba(255, 255, 255, 0.05); }
    .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #64748b; }
  </style>
</head>
<body>
  <div class="container">
    <div class="glass-card">
      <div class="header">
        <h1 class="title">Thanks for reaching out, <span class="gradient-text">${name}</span>!</h1>
      </div>
      
      <div class="content">
        <p>Hi ${name},</p>
        <p>I've received your message and I'm looking forward to learning more about your project.</p>
        <p>I typically respond within 24 hours. If your request is urgent, feel free to reply directly to this email or reach out to me via WhatsApp at +91 9328936902.</p>
        <br/>
        <p>Best regards,<br/><strong>Meet Patel</strong><br/>Freelance Full Stack Developer</p>
      </div>
    </div>
  </div>
</body>
</html>
`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, project, botField } = body;

    // 1. Anti-spam honeypot
    if (botField) {
      // If honeypot is filled, it's a bot. Silently return success.
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // 2. Validation
    if (!name || !email || !project) {
      return NextResponse.json(
        { error: 'Name, email, and project details are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    // 3. Configure Transporter
    // IMPORTANT: Hardcoded credentials per user requirement
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'meetp11705@gmail.com',
        pass: 'hykl scof xxei gzne', // TODO: Replace this manually with your 16-character Gmail App Password
      },
    });

    const dateStr = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Kolkata', // Localizing to IST since phone number is +91
      dateStyle: 'full',
      timeStyle: 'long',
    });

    // 4. Send Email to Admin (You)
    await transporter.sendMail({
      from: '"Portfolio Contact" <meetp11705@gmail.com>',
      to: 'meetp11705@gmail.com',
      replyTo: email,
      subject: `🚀 New Portfolio Project Inquiry from ${name}`,
      html: generateAdminEmailHtml(name, email, project, dateStr),
    });

    // 5. Send Auto-Reply to User
    await transporter.sendMail({
      from: '"Meet Patel" <meetp11705@gmail.com>',
      to: email,
      subject: `Thanks for reaching out, ${name}!`,
      html: generateUserEmailHtml(name),
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
