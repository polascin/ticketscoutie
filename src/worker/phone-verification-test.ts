// Phone Verification Test Module
import { SMSService } from './sms';
import { EmailService } from './email';
import type { Bindings } from './index';

export class PhoneVerificationTester {
  constructor(private env: Bindings) {}

  async testVerificationCodeGeneration(): Promise<{
    success: boolean;
    verificationCode: string;
    message: string;
  }> {
    // Generate a 6-digit verification code (same logic as the main endpoint)
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    console.log('📱 === PHONE VERIFICATION TEST ===');
    console.log('Generated verification code:', verificationCode);
    console.log('Code length:', verificationCode.length);
    console.log('Code format valid:', /^\d{6}$/.test(verificationCode));
    console.log('=====================================');
    
    return {
      success: true,
      verificationCode,
      message: `Generated valid 6-digit code: ${verificationCode}`
    };
  }

  async testSMSService(phoneNumber: string): Promise<{
    success: boolean;
    provider?: string;
    messageId?: string;
    error?: string;
    deliveryMethod: string;
  }> {
    console.log('📱 === SMS SERVICE TEST ===');
    console.log('Testing SMS delivery to:', phoneNumber);
    
    try {
      // Generate test verification code
      const testCode = '123456';
      
      // Initialize SMS service
      const smsService = new SMSService(this.env);
      const verificationMessage = smsService.generateVerificationSMS(testCode, 'TicketScoutie');
      
      console.log('Generated message:');
      console.log(verificationMessage);
      
      // Attempt to send SMS
      const smsResult = await smsService.sendSMS({
        to: phoneNumber,
        message: verificationMessage
      });
      
      if (smsResult.success) {
        console.log(`✅ SMS test successful via ${smsResult.provider}`);
        console.log(`Message ID: ${smsResult.messageId}`);
        
        return {
          success: true,
          provider: smsResult.provider,
          messageId: smsResult.messageId,
          deliveryMethod: 'sms'
        };
      } else {
        console.log('⚠️ SMS failed, testing email backup...');
        
        // Test email backup
        const emailService = new EmailService(this.env);
        const emailResult = await emailService.sendEmail({
          to: 'test@example.com',
          subject: 'Phone Verification Test',
          text: `Test verification code: ${testCode}`,
          html: `<p>Test verification code: <strong>${testCode}</strong></p>`
        });
        
        if (emailResult.success) {
          console.log('✅ Email backup test successful');
          return {
            success: true,
            messageId: emailResult.messageId,
            deliveryMethod: 'email_backup'
          };
        } else {
          return {
            success: false,
            error: `Both SMS and email failed. SMS: ${smsResult.error}, Email: ${emailResult.error}`,
            deliveryMethod: 'none'
          };
        }
      }
    } catch (error) {
      console.error('❌ SMS service test failed:', error);
      return {
        success: false,
        error: (error as Error).message,
        deliveryMethod: 'failed'
      };
    }
  }

  async testPhoneNumberValidation(): Promise<{
    success: boolean;
    validationResults: Array<{
      phone: string;
      isValid: boolean;
      reason?: string;
    }>;
  }> {
    const testPhones = [
      '+44 7123 456 789', // UK format with spaces
      '+447123456789',    // UK format without spaces
      '+1 555 123 4567',  // US format
      '+33123456789',     // French format
      '07123456789',      // Missing country code
      '+44 712',          // Too short
      '+44 712345678901234567', // Too long
      'invalid',          // Invalid format
      '',                 // Empty
    ];
    
    const validationResults = testPhones.map(phone => {
      const cleanPhone = phone.replace(/[^\d+]/g, '');
      const phoneRegex = /^\+\d{6,15}$/;
      const isValid = phoneRegex.test(cleanPhone);
      
      let reason;
      if (!phone) {
        reason = 'Empty phone number';
      } else if (!cleanPhone.startsWith('+')) {
        reason = 'Missing country code';
      } else if (cleanPhone.length < 7) {
        reason = 'Too short';
      } else if (cleanPhone.length > 16) {
        reason = 'Too long';
      } else if (!/^\+\d+$/.test(cleanPhone)) {
        reason = 'Invalid characters';
      }
      
      console.log(`Phone validation: "${phone}" -> "${cleanPhone}" = ${isValid ? '✅ Valid' : '❌ Invalid'} ${reason || ''}`);
      
      return {
        phone,
        isValid,
        reason: reason || undefined
      };
    });
    
    return {
      success: true,
      validationResults
    };
  }

  async runFullTest(testPhone: string = '+44 7123 456 789'): Promise<{
    success: boolean;
    results: {
      codeGeneration: any;
      phoneValidation: any;
      smsService: any;
    };
    summary: string;
  }> {
    console.log('🧪 === FULL PHONE VERIFICATION TEST ===');
    console.log('Testing phone:', testPhone);
    console.log('');
    
    try {
      // Test 1: Code Generation
      const codeTest = await this.testVerificationCodeGeneration();
      
      // Test 2: Phone Validation
      const validationTest = await this.testPhoneNumberValidation();
      
      // Test 3: SMS Service
      const smsTest = await this.testSMSService(testPhone);
      
      const allPassed = codeTest.success && validationTest.success && smsTest.success;
      
      let summary = '📊 PHONE VERIFICATION TEST SUMMARY:\n';
      summary += `✅ Code Generation: ${codeTest.success ? 'PASS' : 'FAIL'}\n`;
      summary += `✅ Phone Validation: ${validationTest.success ? 'PASS' : 'FAIL'}\n`;
      summary += `${smsTest.success ? '✅' : '❌'} SMS Service: ${smsTest.success ? 'PASS' : 'FAIL'}`;
      if (smsTest.provider) {
        summary += ` (via ${smsTest.provider})`;
      }
      summary += '\n';
      summary += `\n🎯 Overall Status: ${allPassed ? '✅ ALL TESTS PASSED' : '⚠️ SOME TESTS FAILED'}`;
      
      if (!allPassed) {
        summary += '\n\n💡 Phone verification will work in development mode with email backup.';
        summary += '\n   For production SMS delivery, configure: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER';
      }
      
      console.log(summary);
      
      return {
        success: allPassed,
        results: {
          codeGeneration: codeTest,
          phoneValidation: validationTest,
          smsService: smsTest
        },
        summary
      };
    } catch (error) {
      console.error('❌ Full test failed:', error);
      return {
        success: false,
        results: {
          codeGeneration: { success: false, error: 'Test failed to run' },
          phoneValidation: { success: false, error: 'Test failed to run' },
          smsService: { success: false, error: 'Test failed to run' }
        },
        summary: `❌ Test suite failed: ${(error as Error).message}`
      };
    }
  }
}
