import { Bindings } from './index';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

interface SMTPResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export class EmailService {
  constructor(private env: Bindings) {}

  async sendEmail(options: EmailOptions): Promise<SMTPResponse> {
    try {
      // Create the email headers and body
      const boundary = `----formdata-${Date.now()}`;
      const emailBody = this.createEmailBody(options, boundary);

      // Create SMTP authentication
      const auth = btoa(`${this.env.SMTP_USER}:${this.env.SMTP_PASS}`);

      // Send email via SMTP API (using Mailgun API as example)
      const response = await fetch(`https://api.mailgun.net/v3/${this.getDomain()}/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': `multipart/form-data; boundary=${boundary}`,
        },
        body: emailBody,
      });

      if (response.ok) {
        const result = await response.json() as { id: string; message: string };
        return {
          success: true,
          messageId: result.id,
        };
      } else {
        const error = await response.text();
        console.error('SMTP send failed:', error);
        return {
          success: false,
          error: `SMTP send failed: ${error}`,
        };
      }
    } catch (error) {
      console.error('Email send error:', error);
      return {
        success: false,
        error: `Email send error: ${error}`,
      };
    }
  }

  private getDomain(): string {
    // Extract domain from SMTP_FROM_EMAIL
    return this.env.SMTP_FROM_EMAIL.split('@')[1] || 'ticketscoutie.com';
  }

  private createEmailBody(options: EmailOptions, boundary: string): string {
    const parts = [
      `--${boundary}`,
      `Content-Disposition: form-data; name="from"`,
      '',
      `${this.env.SMTP_FROM_NAME} <${this.env.SMTP_FROM_EMAIL}>`,
      `--${boundary}`,
      `Content-Disposition: form-data; name="to"`,
      '',
      options.to,
      `--${boundary}`,
      `Content-Disposition: form-data; name="subject"`,
      '',
      options.subject,
      `--${boundary}`,
      `Content-Disposition: form-data; name="html"`,
      '',
      options.html,
    ];

    if (options.text) {
      parts.push(
        `--${boundary}`,
        `Content-Disposition: form-data; name="text"`,
        '',
        options.text,
      );
    }

    parts.push(`--${boundary}--`);
    return parts.join('\r\n');
  }

  // Email template generators
  generateVerificationEmail(email: string, firstName: string, verificationUrl: string): EmailOptions {
    const subject = 'Verify your TicketScoutie account';
    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <style>
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      margin: 0;
      padding: 0;
      background-color: #f7f9fc;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .header {
      background: linear-gradient(135deg, #059669 0%, #0d9488 100%);
      padding: 40px 20px;
      text-align: center;
    }
    .header img {
      width: 60px;
      height: 60px;
      margin-bottom: 16px;
    }
    .header h1 {
      color: white;
      margin: 0;
      font-size: 28px;
      font-weight: 700;
    }
    .content {
      padding: 40px 30px;
    }
    .greeting {
      font-size: 18px;
      margin-bottom: 20px;
      color: #1f2937;
    }
    .message {
      margin-bottom: 30px;
      color: #4b5563;
      line-height: 1.7;
    }
    .cta-button {
      display: inline-block;
      background: linear-gradient(135deg, #059669 0%, #0d9488 100%);
      color: white;
      text-decoration: none;
      padding: 16px 32px;
      border-radius: 8px;
      font-weight: 600;
      text-align: center;
      margin: 20px 0;
      box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
      transition: all 0.2s ease;
    }
    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(5, 150, 105, 0.4);
    }
    .alternative-link {
      background: #f3f4f6;
      padding: 20px;
      border-radius: 8px;
      margin: 30px 0;
      border-left: 4px solid #059669;
    }
    .alternative-link p {
      margin: 0 0 10px 0;
      font-size: 14px;
      color: #6b7280;
    }
    .alternative-link a {
      word-break: break-all;
      color: #059669;
      text-decoration: none;
    }
    .footer {
      background: #f9fafb;
      padding: 30px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
    }
    .footer p {
      margin: 0;
      font-size: 14px;
      color: #6b7280;
    }
    .security-notice {
      background: #fef3c7;
      border: 1px solid #f59e0b;
      border-radius: 8px;
      padding: 16px;
      margin: 20px 0;
    }
    .security-notice p {
      margin: 0;
      font-size: 14px;
      color: #92400e;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <img src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" alt="TicketScoutie" />
      <h1>Email Verification</h1>
    </div>
    
    <div class="content">
      <div class="greeting">Hello ${firstName || 'there'}!</div>
      
      <div class="message">
        <p>Thank you for joining TicketScoutie! We're excited to help you never miss out on your favourite football matches.</p>
        <p>To get started and secure your account, please verify your email address by clicking the button below:</p>
      </div>
      
      <div style="text-align: center;">
        <a href="${verificationUrl}" class="cta-button">Verify Email Address</a>
      </div>
      
      <div class="alternative-link">
        <p><strong>Can't click the button?</strong> Copy and paste this link into your browser:</p>
        <a href="${verificationUrl}">${verificationUrl}</a>
      </div>
      
      <div class="security-notice">
        <p><strong>Security Notice:</strong> This verification link will expire in 24 hours. If you didn't create a TicketScoutie account, you can safely ignore this email.</p>
      </div>
      
      <div class="message">
        <p>Once verified, you'll be able to:</p>
        <ul>
          <li>Set up ticket alerts for your favourite teams</li>
          <li>Track ticket prices and availability</li>
          <li>Access premium features with a subscription</li>
          <li>Never miss out on match tickets again!</li>
        </ul>
      </div>
    </div>
    
    <div class="footer">
      <p>This email was sent to ${email}. If you have any questions, contact us at <a href="mailto:support@ticketscoutie.com" style="color: #059669;">support@ticketscoutie.com</a></p>
      <p style="margin-top: 10px;">&copy; 2024 TicketScoutie. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;

    const text = `
Hello ${firstName || 'there'}!

Thank you for joining TicketScoutie! We're excited to help you never miss out on your favourite football matches.

To get started and secure your account, please verify your email address by clicking this link:
${verificationUrl}

This verification link will expire in 24 hours. If you didn't create a TicketScoutie account, you can safely ignore this email.

Once verified, you'll be able to:
- Set up ticket alerts for your favourite teams
- Track ticket prices and availability  
- Access premium features with a subscription
- Never miss out on match tickets again!

If you have any questions, contact us at support@ticketscoutie.com

© 2024 TicketScoutie. All rights reserved.
`;

    return {
      to: email,
      subject,
      html,
      text,
    };
  }

  generatePasswordResetEmail(email: string, firstName: string, resetUrl: string): EmailOptions {
    const subject = 'Reset your TicketScoutie password';
    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <style>
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      margin: 0;
      padding: 0;
      background-color: #f7f9fc;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .header {
      background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%);
      padding: 40px 20px;
      text-align: center;
    }
    .header img {
      width: 60px;
      height: 60px;
      margin-bottom: 16px;
      filter: brightness(0) invert(1);
    }
    .header h1 {
      color: white;
      margin: 0;
      font-size: 28px;
      font-weight: 700;
    }
    .content {
      padding: 40px 30px;
    }
    .greeting {
      font-size: 18px;
      margin-bottom: 20px;
      color: #1f2937;
    }
    .message {
      margin-bottom: 30px;
      color: #4b5563;
      line-height: 1.7;
    }
    .cta-button {
      display: inline-block;
      background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%);
      color: white;
      text-decoration: none;
      padding: 16px 32px;
      border-radius: 8px;
      font-weight: 600;
      text-align: center;
      margin: 20px 0;
      box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
    }
    .alternative-link {
      background: #fef2f2;
      padding: 20px;
      border-radius: 8px;
      margin: 30px 0;
      border-left: 4px solid #dc2626;
    }
    .alternative-link p {
      margin: 0 0 10px 0;
      font-size: 14px;
      color: #6b7280;
    }
    .alternative-link a {
      word-break: break-all;
      color: #dc2626;
      text-decoration: none;
    }
    .footer {
      background: #f9fafb;
      padding: 30px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
    }
    .footer p {
      margin: 0;
      font-size: 14px;
      color: #6b7280;
    }
    .security-notice {
      background: #fef3c7;
      border: 1px solid #f59e0b;
      border-radius: 8px;
      padding: 16px;
      margin: 20px 0;
    }
    .security-notice p {
      margin: 0;
      font-size: 14px;
      color: #92400e;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <img src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" alt="TicketScoutie" />
      <h1>Password Reset</h1>
    </div>
    
    <div class="content">
      <div class="greeting">Hello ${firstName || 'there'}!</div>
      
      <div class="message">
        <p>We received a request to reset the password for your TicketScoutie account.</p>
        <p>If you made this request, click the button below to set a new password:</p>
      </div>
      
      <div style="text-align: center;">
        <a href="${resetUrl}" class="cta-button">Reset Password</a>
      </div>
      
      <div class="alternative-link">
        <p><strong>Can't click the button?</strong> Copy and paste this link into your browser:</p>
        <a href="${resetUrl}">${resetUrl}</a>
      </div>
      
      <div class="security-notice">
        <p><strong>Security Notice:</strong> This password reset link will expire in 1 hour. If you didn't request a password reset, you can safely ignore this email - your account remains secure.</p>
      </div>
    </div>
    
    <div class="footer">
      <p>This email was sent to ${email}. If you have any questions, contact us at <a href="mailto:support@ticketscoutie.com" style="color: #dc2626;">support@ticketscoutie.com</a></p>
      <p style="margin-top: 10px;">&copy; 2024 TicketScoutie. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;

    const text = `
Hello ${firstName || 'there'}!

We received a request to reset the password for your TicketScoutie account.

If you made this request, click this link to set a new password:
${resetUrl}

This password reset link will expire in 1 hour. If you didn't request a password reset, you can safely ignore this email - your account remains secure.

If you have any questions, contact us at support@ticketscoutie.com

© 2024 TicketScoutie. All rights reserved.
`;

    return {
      to: email,
      subject,
      html,
      text,
    };
  }

  generateWelcomeEmail(email: string, firstName: string): EmailOptions {
    const subject = 'Welcome to TicketScoutie! 🎉';
    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <style>
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      margin: 0;
      padding: 0;
      background-color: #f7f9fc;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .header {
      background: linear-gradient(135deg, #059669 0%, #0d9488 100%);
      padding: 40px 20px;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .header::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
      animation: shimmer 3s ease-in-out infinite;
    }
    @keyframes shimmer {
      0%, 100% { transform: translateX(-100%); }
      50% { transform: translateX(100%); }
    }
    .header img {
      width: 80px;
      height: 80px;
      margin-bottom: 20px;
      position: relative;
      z-index: 2;
    }
    .header h1 {
      color: white;
      margin: 0;
      font-size: 32px;
      font-weight: 700;
      position: relative;
      z-index: 2;
    }
    .content {
      padding: 40px 30px;
    }
    .greeting {
      font-size: 20px;
      margin-bottom: 20px;
      color: #1f2937;
      font-weight: 600;
    }
    .message {
      margin-bottom: 30px;
      color: #4b5563;
      line-height: 1.7;
    }
    .feature-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin: 30px 0;
    }
    .feature-card {
      background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
      padding: 20px;
      border-radius: 12px;
      border: 1px solid #bbf7d0;
      text-align: center;
    }
    .feature-card h3 {
      color: #059669;
      margin: 0 0 10px 0;
      font-size: 16px;
    }
    .feature-card p {
      color: #16a34a;
      margin: 0;
      font-size: 14px;
    }
    .cta-button {
      display: inline-block;
      background: linear-gradient(135deg, #059669 0%, #0d9488 100%);
      color: white;
      text-decoration: none;
      padding: 16px 32px;
      border-radius: 8px;
      font-weight: 600;
      text-align: center;
      margin: 20px 0;
      box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
    }
    .tips {
      background: #f0f9ff;
      border-left: 4px solid #0ea5e9;
      padding: 20px;
      border-radius: 8px;
      margin: 30px 0;
    }
    .tips h3 {
      color: #0369a1;
      margin: 0 0 15px 0;
      font-size: 18px;
    }
    .tips ul {
      margin: 0;
      padding-left: 20px;
      color: #075985;
    }
    .tips li {
      margin-bottom: 8px;
    }
    .footer {
      background: #f9fafb;
      padding: 30px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
    }
    .footer p {
      margin: 0;
      font-size: 14px;
      color: #6b7280;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <img src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" alt="TicketScoutie" />
      <h1>Welcome to TicketScoutie!</h1>
    </div>
    
    <div class="content">
      <div class="greeting">Hello ${firstName || 'there'}! 👋</div>
      
      <div class="message">
        <p>Congratulations! Your TicketScoutie account is now active and you're ready to never miss out on your favourite football matches again.</p>
        <p>Here's what you can do with your new account:</p>
      </div>
      
      <div class="feature-grid">
        <div class="feature-card">
          <h3>🔔 Smart Alerts</h3>
          <p>Get notified instantly when tickets become available for your favourite teams</p>
        </div>
        <div class="feature-card">
          <h3>📈 Price Tracking</h3>
          <p>Monitor ticket prices and get alerts when they drop to your target price</p>
        </div>
        <div class="feature-card">
          <h3>⚡ Quick Setup</h3>
          <p>Set up your preferences for faster ticket purchases and automated alerts</p>
        </div>
        <div class="feature-card">
          <h3>🌍 Full Coverage</h3>
          <p>Track tickets across all major UK and European football leagues</p>
        </div>
      </div>
      
      <div style="text-align: center;">
        <a href="https://ticketscoutie.mocha.app/dashboard" class="cta-button">Get Started Now</a>
      </div>
      
      <div class="tips">
        <h3>💡 Pro Tips to Get Started:</h3>
        <ul>
          <li><strong>Set up your profile:</strong> Add your details for faster ticket purchases</li>
          <li><strong>Create alerts:</strong> Never miss tickets for your favourite teams</li>
          <li><strong>Consider Pro plan:</strong> Unlock advanced features like SMS notifications and price tracking</li>
          <li><strong>Enable notifications:</strong> Get instant alerts via email or SMS</li>
        </ul>
      </div>
      
      <div class="message">
        <p>Join over 50,000 football fans who trust TicketScoutie to keep them updated on ticket availability.</p>
        <p>If you have any questions or need help getting started, our support team is here to help!</p>
      </div>
    </div>
    
    <div class="footer">
      <p>Need help? Contact us at <a href="mailto:support@ticketscoutie.com" style="color: #059669;">support@ticketscoutie.com</a> or visit our <a href="https://ticketscoutie.mocha.app/help" style="color: #059669;">help centre</a></p>
      <p style="margin-top: 10px;">&copy; 2024 TicketScoutie. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;

    const text = `
Welcome to TicketScoutie! 🎉

Hello ${firstName || 'there'}!

Congratulations! Your TicketScoutie account is now active and you're ready to never miss out on your favourite football matches again.

Here's what you can do with your new account:

🔔 Smart Alerts - Get notified instantly when tickets become available for your favourite teams
📈 Price Tracking - Monitor ticket prices and get alerts when they drop to your target price  
⚡ Quick Setup - Set up your preferences for faster ticket purchases and automated alerts
🌍 Full Coverage - Track tickets across all major UK and European football leagues

Get started now: https://ticketscoutie.mocha.app/dashboard

Pro Tips to Get Started:
- Set up your profile: Add your details for faster ticket purchases
- Create alerts: Never miss tickets for your favourite teams
- Consider Pro plan: Unlock advanced features like SMS notifications and price tracking
- Enable notifications: Get instant alerts via email or SMS

Join over 50,000 football fans who trust TicketScoutie to keep them updated on ticket availability.

If you have any questions or need help getting started, our support team is here to help!

Need help? Contact us at support@ticketscoutie.com

© 2024 TicketScoutie. All rights reserved.
`;

    return {
      to: email,
      subject,
      html,
      text,
    };
  }

  generateAlertNotificationEmail(
    email: string,
    firstName: string,
    matchDetails: {
      homeTeam: string;
      awayTeam: string;
      league: string;
      matchDate: string;
      venue?: string;
      ticketUrl?: string;
    }
  ): EmailOptions {
    const matchTitle = `${matchDetails.homeTeam} vs ${matchDetails.awayTeam}`;
    const subject = `🎟️ Tickets Available: ${matchTitle}`;
    const formattedDate = new Date(matchDetails.matchDate).toLocaleDateString('en-GB', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <style>
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      margin: 0;
      padding: 0;
      background-color: #f7f9fc;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .header {
      background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
      padding: 30px 20px;
      text-align: center;
    }
    .header img {
      width: 50px;
      height: 50px;
      margin-bottom: 16px;
      filter: brightness(0) invert(1);
    }
    .header h1 {
      color: white;
      margin: 0;
      font-size: 24px;
      font-weight: 700;
    }
    .content {
      padding: 30px;
    }
    .match-card {
      background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
      border: 2px solid #0ea5e9;
      border-radius: 12px;
      padding: 25px;
      margin: 25px 0;
      text-align: center;
    }
    .match-title {
      font-size: 24px;
      font-weight: 700;
      color: #0c4a6e;
      margin-bottom: 10px;
    }
    .match-details {
      color: #075985;
      margin-bottom: 20px;
    }
    .cta-button {
      display: inline-block;
      background: linear-gradient(135deg, #059669 0%, #0d9488 100%);
      color: white;
      text-decoration: none;
      padding: 16px 32px;
      border-radius: 8px;
      font-weight: 600;
      text-align: center;
      margin: 20px 0;
      box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
      font-size: 16px;
    }
    .urgent-notice {
      background: #fef2f2;
      border: 2px solid #ef4444;
      border-radius: 8px;
      padding: 16px;
      margin: 20px 0;
      text-align: center;
    }
    .urgent-notice p {
      margin: 0;
      font-weight: 600;
      color: #dc2626;
    }
    .footer {
      background: #f9fafb;
      padding: 20px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
      font-size: 12px;
      color: #6b7280;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <img src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" alt="TicketScoutie" />
      <h1>🎟️ Tickets Available!</h1>
    </div>
    
    <div class="content">
      <p>Hi ${firstName || 'there'}!</p>
      
      <p><strong>Great news!</strong> Tickets are now available for a match you're tracking:</p>
      
      <div class="match-card">
        <div class="match-title">${matchTitle}</div>
        <div class="match-details">
          <strong>${matchDetails.league}</strong><br>
          📅 ${formattedDate}
          ${matchDetails.venue ? `<br>📍 ${matchDetails.venue}` : ''}
        </div>
        
        ${matchDetails.ticketUrl ? `
        <div style="text-align: center;">
          <a href="${matchDetails.ticketUrl}" class="cta-button">Buy Tickets Now</a>
        </div>
        ` : ''}
      </div>
      
      <div class="urgent-notice">
        <p>⏰ Act fast! Popular matches sell out quickly.</p>
      </div>
      
      <p>This alert was sent based on your TicketScoutie preferences. You can manage your alerts and preferences in your dashboard.</p>
    </div>
    
    <div class="footer">
      <p>You received this because you have an active alert for this match.</p>
      <p><a href="https://ticketscoutie.mocha.app/dashboard" style="color: #059669;">Manage Alerts</a> | <a href="mailto:support@ticketscoutie.com" style="color: #059669;">Support</a></p>
    </div>
  </div>
</body>
</html>`;

    const text = `
🎟️ Tickets Available!

Hi ${firstName || 'there'}!

Great news! Tickets are now available for a match you're tracking:

${matchTitle}
${matchDetails.league}
📅 ${formattedDate}
${matchDetails.venue ? `📍 ${matchDetails.venue}` : ''}

${matchDetails.ticketUrl ? `Buy Tickets: ${matchDetails.ticketUrl}` : ''}

⏰ Act fast! Popular matches sell out quickly.

This alert was sent based on your TicketScoutie preferences. You can manage your alerts and preferences in your dashboard.

Manage Alerts: https://ticketscoutie.mocha.app/dashboard
Support: support@ticketscoutie.com

© 2024 TicketScoutie. All rights reserved.
`;

    return {
      to: email,
      subject,
      html,
      text,
    };
  }
}
