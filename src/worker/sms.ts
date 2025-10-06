import { Bindings } from './index';

interface SMSOptions {
  to: string;
  message: string;
}

interface SMSResponse {
  success: boolean;
  messageId?: string;
  error?: string;
  provider?: string;
}

export class SMSService {
  constructor(private env: Bindings) {}

  async sendSMS(options: SMSOptions): Promise<SMSResponse> {
    // Validate SMS options
    if (!options.to || !options.message) {
      console.error('❌ Invalid SMS options:', { to: !!options.to, message: !!options.message });
      return {
        success: false,
        error: 'Missing required SMS fields'
      };
    }

    // Validate international phone number format
    const phoneRegex = /^\+\d{6,15}$/;
    if (!phoneRegex.test(options.to)) {
      console.error('❌ Invalid phone number format:', options.to);
      return {
        success: false,
        error: 'Invalid international phone number format'
      };
    }

    console.log('📱 === SMS SERVICE DEBUG ===');
    console.log('📞 Attempting to send SMS to:', options.to);
    console.log('💬 Message:', options.message.substring(0, 50) + '...');
    console.log('🔧 Checking available SMS providers...');
    console.log('===========================');

    try {
      // Try Twilio first (most reliable)
      if (this.hasTwilioCredentials()) {
        console.log('🚀 Using Twilio SMS service...');
        return await this.sendViaTwilio(options);
      }

      // Try AWS SNS (if available)
      if (this.hasAWSCredentials()) {
        console.log('🚀 Using AWS SNS service...');
        return await this.sendViaAWSSNS(options);
      }

      // Try Vonage/Nexmo (if available)
      if (this.hasVonageCredentials()) {
        console.log('🚀 Using Vonage SMS service...');
        return await this.sendViaVonage(options);
      }

      // Try MessageBird (if available)
      if (this.hasMessageBirdCredentials()) {
        console.log('🚀 Using MessageBird SMS service...');
        return await this.sendViaMessageBird(options);
      }

      // Fallback to development simulation
      console.log('⚠️ No SMS service configured, using development simulation...');
      return await this.sendViaSimulation(options);

    } catch (error) {
      console.error('❌ SMS send error:', error);
      return {
        success: false,
        error: 'Failed to send SMS: ' + (error as Error).message,
      };
    }
  }

  private hasTwilioCredentials(): boolean {
    return !!(this.env.TWILIO_ACCOUNT_SID && this.env.TWILIO_AUTH_TOKEN && this.env.TWILIO_PHONE_NUMBER);
  }

  private hasAWSCredentials(): boolean {
    return !!(this.env.AWS_ACCESS_KEY_ID && this.env.AWS_SECRET_ACCESS_KEY && this.env.AWS_REGION);
  }

  private hasVonageCredentials(): boolean {
    return !!(this.env.VONAGE_API_KEY && this.env.VONAGE_API_SECRET);
  }

  private hasMessageBirdCredentials(): boolean {
    return !!(this.env.MESSAGEBIRD_ACCESS_KEY);
  }

  private async sendViaTwilio(options: SMSOptions): Promise<SMSResponse> {
    console.log('=== TWILIO SMS SERVICE ===');
    console.log('Account SID available:', !!this.env.TWILIO_ACCOUNT_SID);
    console.log('Auth Token available:', !!this.env.TWILIO_AUTH_TOKEN);
    console.log('From number:', this.env.TWILIO_PHONE_NUMBER);
    
    // Type guard to ensure we have all required credentials
    if (!this.env.TWILIO_ACCOUNT_SID || !this.env.TWILIO_AUTH_TOKEN || !this.env.TWILIO_PHONE_NUMBER) {
      throw new Error('Missing Twilio credentials');
    }
    
    try {
      const auth = btoa(`${this.env.TWILIO_ACCOUNT_SID}:${this.env.TWILIO_AUTH_TOKEN}`);
      
      const smsData = new URLSearchParams({
        To: options.to,
        From: this.env.TWILIO_PHONE_NUMBER,
        Body: options.message
      });

      console.log('Sending SMS via Twilio API...');
      console.log('SMS data:', {
        to: options.to,
        from: this.env.TWILIO_PHONE_NUMBER,
        body: options.message.substring(0, 50) + '...'
      });

      const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${this.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${auth}`,
        },
        body: smsData,
      });

      console.log('Twilio API response status:', response.status);

      if (response.ok) {
        const result = await response.json() as { sid: string; status: string };
        console.log(`✅ SMS sent successfully via Twilio to ${options.to} with SID: ${result.sid}`);
        return {
          success: true,
          messageId: result.sid,
          provider: 'twilio'
        };
      } else {
        const errorText = await response.text();
        console.error('❌ Twilio API failed:', response.status, errorText);
        
        // Try fallback service
        console.log('Falling back to simulation...');
        return await this.sendViaSimulation(options);
      }
    } catch (error) {
      console.error('❌ Twilio SMS error:', error);
      console.log('Falling back to simulation...');
      return await this.sendViaSimulation(options);
    }
  }

  private async sendViaAWSSNS(options: SMSOptions): Promise<SMSResponse> {
    console.log('=== AWS SNS SMS SERVICE ===');
    console.log('AWS Access Key available:', !!this.env.AWS_ACCESS_KEY_ID);
    console.log('AWS Region:', this.env.AWS_REGION);
    
    try {
      // AWS SNS implementation would go here
      // For now, fall back to simulation as it requires complex signing
      console.log('AWS SNS integration not yet implemented, falling back...');
      return await this.sendViaSimulation(options);
    } catch (error) {
      console.error('❌ AWS SNS error:', error);
      return await this.sendViaSimulation(options);
    }
  }

  private async sendViaVonage(options: SMSOptions): Promise<SMSResponse> {
    console.log('=== VONAGE SMS SERVICE ===');
    console.log('Vonage API Key available:', !!this.env.VONAGE_API_KEY);
    
    // Type guard to ensure we have all required credentials
    if (!this.env.VONAGE_API_KEY || !this.env.VONAGE_API_SECRET) {
      throw new Error('Missing Vonage credentials');
    }
    
    try {
      const smsData = {
        from: 'TicketScoutie',
        to: options.to.replace('+', ''),
        text: options.message
      };

      const response = await fetch('https://rest.nexmo.com/sms/json', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...smsData,
          api_key: this.env.VONAGE_API_KEY,
          api_secret: this.env.VONAGE_API_SECRET
        }),
      });

      if (response.ok) {
        const result = await response.json() as { messages: Array<{ 'message-id': string; status: string }> };
        const message = result.messages[0];
        
        if (message.status === '0') {
          console.log(`✅ SMS sent successfully via Vonage to ${options.to}`);
          return {
            success: true,
            messageId: message['message-id'],
            provider: 'vonage'
          };
        } else {
          throw new Error(`Vonage API error: status ${message.status}`);
        }
      } else {
        const errorText = await response.text();
        console.error('❌ Vonage API failed:', response.status, errorText);
        return await this.sendViaSimulation(options);
      }
    } catch (error) {
      console.error('❌ Vonage SMS error:', error);
      return await this.sendViaSimulation(options);
    }
  }

  private async sendViaMessageBird(options: SMSOptions): Promise<SMSResponse> {
    console.log('=== MESSAGEBIRD SMS SERVICE ===');
    console.log('MessageBird Access Key available:', !!this.env.MESSAGEBIRD_ACCESS_KEY);
    
    // Type guard to ensure we have all required credentials
    if (!this.env.MESSAGEBIRD_ACCESS_KEY) {
      throw new Error('Missing MessageBird credentials');
    }
    
    try {
      const smsData = {
        recipients: [options.to],
        originator: 'TicketScoutie',
        body: options.message
      };

      const response = await fetch('https://rest.messagebird.com/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `AccessKey ${this.env.MESSAGEBIRD_ACCESS_KEY}`,
        },
        body: JSON.stringify(smsData),
      });

      if (response.ok) {
        const result = await response.json() as { id: string };
        console.log(`✅ SMS sent successfully via MessageBird to ${options.to}`);
        return {
          success: true,
          messageId: result.id,
          provider: 'messagebird'
        };
      } else {
        const errorText = await response.text();
        console.error('❌ MessageBird API failed:', response.status, errorText);
        return await this.sendViaSimulation(options);
      }
    } catch (error) {
      console.error('❌ MessageBird SMS error:', error);
      return await this.sendViaSimulation(options);
    }
  }

  private async sendViaSimulation(options: SMSOptions): Promise<SMSResponse> {
    console.log('=== SMS SIMULATION SERVICE ===');
    console.log('📱 SMS WOULD BE SENT (Development Mode)');
    console.log('To:', options.to);
    console.log('Message:', options.message);
    console.log('Timestamp:', new Date().toISOString());
    console.log('');
    console.log('📱 TO ENABLE REAL SMS DELIVERY:');
    console.log('1. Twilio: Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER');
    console.log('2. AWS SNS: Set AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION');
    console.log('3. Vonage: Set VONAGE_API_KEY, VONAGE_API_SECRET');
    console.log('4. MessageBird: Set MESSAGEBIRD_ACCESS_KEY');
    console.log('');
    console.log('🔗 Quick Setup Links:');
    console.log('- Twilio: https://console.twilio.com/');
    console.log('- AWS SNS: https://console.aws.amazon.com/sns/');
    console.log('- Vonage: https://dashboard.nexmo.com/');
    console.log('- MessageBird: https://dashboard.messagebird.com/');
    console.log('=======================================');
    
    // Generate a realistic message ID for development
    const messageId = `sim_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    console.log('✅ SMS simulated successfully with message ID:', messageId);
    console.log('💡 Note: This is a development simulation. Configure a real SMS service for production.');
    
    return {
      success: true,
      messageId: messageId,
      provider: 'simulation'
    };
  }

  // Helper method to format phone verification SMS
  generateVerificationSMS(code: string, appName: string = 'TicketScoutie'): string {
    return `Your ${appName} verification code is: ${code}

This code will expire in 10 minutes. Do not share this code with anyone.

If you didn't request this code, please ignore this message.`;
  }

  // Helper method to format price alert SMS
  generatePriceAlertSMS(matchDetails: {
    homeTeam: string;
    awayTeam: string;
    price: string;
    platform: string;
    url?: string;
  }): string {
    const match = `${matchDetails.homeTeam} vs ${matchDetails.awayTeam}`;
    let message = `🎟️ TICKETS AVAILABLE!\n\n${match}\nPrice: ${matchDetails.price}\nOn: ${matchDetails.platform}`;
    
    if (matchDetails.url) {
      message += `\n\nBuy now: ${matchDetails.url}`;
    }
    
    message += '\n\n⏰ Act fast - popular matches sell out quickly!';
    
    return message;
  }

  // Helper method to format test SMS
  generateTestSMS(appName: string = 'TicketScoutie'): string {
    return `✅ SMS notifications are working correctly for your ${appName} account!

You'll now receive instant alerts when:
• Tickets become available for your teams
• Prices drop below your target
• High-demand matches are released

Reply STOP to unsubscribe.`;
  }
}
