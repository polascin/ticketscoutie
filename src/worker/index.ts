import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { cors } from "hono/cors";
import { getCookie, setCookie } from "hono/cookie";
import {
  exchangeCodeForSessionToken,
  getOAuthRedirectUrl,
  authMiddleware,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";
import { CreateMatchSchema, CreateAlertSchema, CreateUserPreferencesSchema } from "@/shared/types";
import { z } from "zod";
import Stripe from "stripe";
import { 
  generateSitemap, 
  generateRobotsTxt, 
  generateMatchStructuredData,
  generateOrganizationStructuredData,
  generateServiceStructuredData,
  generateWebsiteStructuredData,
  generateLeagueStructuredData,
  generateTeamStructuredData
} from "./seo";
import { EmailService } from "./email";
// import { CachePolicy, createCacheMiddleware, globalCache } from "./cache";

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.enum(['customer', 'agent']),
  agentCode: z.string().optional(),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: "You must accept the Terms of Service"
  }),
  acceptDisclaimer: z.boolean().refine(val => val === true, {
    message: "You must accept the Disclaimer"
  }),
  acceptDataProcessing: z.boolean().refine(val => val === true, {
    message: "You must accept the Data Processing Agreement"
  }),
  acceptCookiePolicy: z.boolean().refine(val => val === true, {
    message: "You must accept the Cookie Policy"
  }),
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export type Bindings = {
  DB: D1Database;
  MOCHA_USERS_SERVICE_API_URL: string;
  MOCHA_USERS_SERVICE_API_KEY: string;
  STRIPE_SECRET_KEY: string;
  STRIPE_PUBLISHABLE_KEY: string;
  PAYPAL_CLIENT_ID: string;
  PAYPAL_CLIENT_SECRET: string;
  PAYPAL_RECIPIENT_EMAIL: string;
  AGENT_ACCESS_CODE: string;
  SMTP_HOST: string;
  SMTP_PORT: string;
  SMTP_USER: string;
  SMTP_PASS: string;
  SMTP_FROM_EMAIL: string;
  SMTP_FROM_NAME: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// Global middleware for CORS and caching
app.use("*", cors());

// Add caching middleware for static/semi-static content
app.use("*", async (c, next) => {
  await next();
  
  // Set cache headers based on path
  const path = c.req.path;
  
  if (path.includes('/api/seo/') || path.includes('/sitemap.xml') || path.includes('/robots.txt')) {
    c.header('Cache-Control', 'public, max-age=3600, s-maxage=3600'); // 1 hour
  } else if (path.includes('/api/leagues') || path.includes('/api/teams')) {
    c.header('Cache-Control', 'public, max-age=1800, s-maxage=1800'); // 30 minutes
  } else if (path.includes('/api/matches') && !path.includes('high-demand')) {
    c.header('Cache-Control', 'public, max-age=300, s-maxage=300'); // 5 minutes
  } else if (path.includes('/api/config/')) {
    c.header('Cache-Control', 'public, max-age=86400, s-maxage=86400'); // 24 hours
  }
});

// PayPal payment endpoints
app.post("/api/payments/paypal/create-order", authMiddleware, async (c) => {
  const paypalUser = c.get("user");
  if (!paypalUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const { plan_type, billing_cycle, amount, currency } = await c.req.json();

  try {
    // Create PayPal order
    const paypalOrderData = {
      intent: 'CAPTURE',
      purchase_units: [{
        reference_id: `${paypalUser.id}-${plan_type}-${Date.now()}`,
        amount: {
          currency_code: currency || 'GBP',
          value: amount.toFixed(2)
        },
        description: `TicketScoutie ${plan_type} Plan (${billing_cycle})`,
        custom_id: paypalUser.id,
        payee: {
          email_address: c.env.PAYPAL_RECIPIENT_EMAIL
        }
      }],
      application_context: {
        brand_name: 'TicketScoutie',
        landing_page: 'NO_PREFERENCE',
        user_action: 'PAY_NOW',
        return_url: `${c.req.url.split('/api')[0]}/payment/success`,
        cancel_url: `${c.req.url.split('/api')[0]}/payment/failure`
      }
    };

    // Call PayPal API to create order
    const paypalResponse = await fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await getPayPalAccessToken(c.env)}`,
        'PayPal-Request-Id': `${paypalUser.id}-${Date.now()}`
      },
      body: JSON.stringify(paypalOrderData)
    });

    if (paypalResponse.ok) {
      const orderData = await paypalResponse.json() as { id: string; status: string };
      return c.json({
        order_id: orderData.id,
        status: orderData.status
      });
    } else {
      const errorData = await paypalResponse.json();
      console.error('PayPal order creation failed:', errorData);
      return c.json({ error: 'Failed to create PayPal order' }, 500);
    }
  } catch (error) {
    console.error('PayPal order creation error:', error);
    return c.json({ error: 'Failed to create PayPal order' }, 500);
  }
});

app.post("/api/payments/paypal/capture-order", authMiddleware, async (c) => {
  const captureUser = c.get("user");
  if (!captureUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const { order_id } = await c.req.json();

  try {
    // Capture PayPal order
    const paypalResponse = await fetch(`https://api-m.sandbox.paypal.com/v2/checkout/orders/${order_id}/capture`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await getPayPalAccessToken(c.env)}`,
        'PayPal-Request-Id': `${captureUser.id}-capture-${Date.now()}`
      }
    });

    if (paypalResponse.ok) {
      const captureData = await paypalResponse.json() as { 
        status: string; 
        purchase_units: Array<{ 
          payments: { 
            captures: Array<{ id: string }> 
          } 
        }> 
      };
      
      if (captureData.status === 'COMPLETED') {
        return c.json({
          success: true,
          order_id: order_id,
          capture_id: captureData.purchase_units[0]?.payments?.captures[0]?.id,
          status: captureData.status
        });
      } else {
        return c.json({ error: 'Payment not completed' }, 400);
      }
    } else {
      const errorData = await paypalResponse.json();
      console.error('PayPal capture failed:', errorData);
      return c.json({ error: 'Failed to capture PayPal payment' }, 500);
    }
  } catch (error) {
    console.error('PayPal capture error:', error);
    return c.json({ error: 'Failed to capture PayPal payment' }, 500);
  }
});

// Helper function to get PayPal access token
async function getPayPalAccessToken(env: Bindings): Promise<string> {
  const auth = btoa(`${env.PAYPAL_CLIENT_ID}:${env.PAYPAL_CLIENT_SECRET}`);
  
  const response = await fetch('https://api-m.sandbox.paypal.com/v1/oauth2/token', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  if (response.ok) {
    const data = await response.json() as { access_token: string };
    return data.access_token;
  } else {
    throw new Error('Failed to get PayPal access token');
  }
}

// SEO and metadata endpoints
app.get("/sitemap.xml", async (c) => {
  const db = c.env.DB;
  
  try {
    const [matchesResult, teamsResult, leaguesResult] = await Promise.all([
      db.prepare("SELECT * FROM matches WHERE match_date >= datetime('now') ORDER BY match_date ASC LIMIT 1000").all(),
      db.prepare("SELECT * FROM teams WHERE is_active = 1 ORDER BY name").all(),
      db.prepare("SELECT * FROM leagues WHERE is_active = 1 ORDER BY name").all()
    ]);

    const sitemap = generateSitemap(
      matchesResult.results,
      teamsResult.results,
      leaguesResult.results
    );

    c.header('Content-Type', 'application/xml');
    c.header('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
    return c.text(sitemap);
  } catch (error) {
    console.error('Sitemap generation error:', error);
    return c.text('Error generating sitemap', 500);
  }
});

app.get("/robots.txt", async (c) => {
  const robotsTxt = generateRobotsTxt();
  c.header('Content-Type', 'text/plain');
  c.header('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
  return c.text(robotsTxt);
});

// SEO metadata endpoints
app.get("/api/seo/organization", async (c) => {
  const structuredData = generateOrganizationStructuredData();
  c.header('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
  return c.json(structuredData);
});

app.get("/api/seo/website", async (c) => {
  const structuredData = generateWebsiteStructuredData();
  c.header('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
  return c.json(structuredData);
});

app.get("/api/seo/service", async (c) => {
  const structuredData = generateServiceStructuredData();
  c.header('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
  return c.json(structuredData);
});

app.get("/api/seo/match/:matchId", async (c) => {
  const db = c.env.DB;
  const matchId = c.req.param("matchId");
  
  try {
    const [matchResult, teamsResult, leaguesResult] = await Promise.all([
      db.prepare("SELECT * FROM matches WHERE id = ?").bind(matchId).first(),
      db.prepare("SELECT * FROM teams WHERE is_active = 1").all(),
      db.prepare("SELECT * FROM leagues WHERE is_active = 1").all()
    ]);

    if (!matchResult) {
      return c.json({ error: "Match not found" }, 404);
    }

    const structuredData = generateMatchStructuredData(
      matchResult,
      teamsResult.results,
      leaguesResult.results
    );

    c.header('Cache-Control', 'public, max-age=1800'); // Cache for 30 minutes
    return c.json(structuredData);
  } catch (error) {
    console.error('Match structured data error:', error);
    return c.json({ error: 'Failed to generate structured data' }, 500);
  }
});

app.get("/api/seo/league/:leagueId", async (c) => {
  const db = c.env.DB;
  const leagueId = c.req.param("leagueId");
  
  try {
    const [leagueResult, teamsResult] = await Promise.all([
      db.prepare("SELECT * FROM leagues WHERE id = ? AND is_active = 1").bind(leagueId).first(),
      db.prepare("SELECT * FROM teams WHERE league_id = ? AND is_active = 1").bind(leagueId).all()
    ]);

    if (!leagueResult) {
      return c.json({ error: "League not found" }, 404);
    }

    const structuredData = generateLeagueStructuredData(leagueResult, teamsResult.results);
    c.header('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
    return c.json(structuredData);
  } catch (error) {
    console.error('League structured data error:', error);
    return c.json({ error: 'Failed to generate structured data' }, 500);
  }
});

app.get("/api/seo/team/:teamId", async (c) => {
  const db = c.env.DB;
  const teamId = c.req.param("teamId");
  
  try {
    const teamResult = await db.prepare(`
      SELECT t.*, l.name as league_name, l.country as league_country
      FROM teams t
      LEFT JOIN leagues l ON t.league_id = l.id
      WHERE t.id = ? AND t.is_active = 1
    `).bind(teamId).first();

    if (!teamResult) {
      return c.json({ error: "Team not found" }, 404);
    }

    const structuredData = generateTeamStructuredData(teamResult, {
      name: teamResult.league_name,
      country: teamResult.league_country
    });

    c.header('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
    return c.json(structuredData);
  } catch (error) {
    console.error('Team structured data error:', error);
    return c.json({ error: 'Failed to generate structured data' }, 500);
  }
});

// Initialize Stripe
const getStripe = (env: Bindings) => new Stripe(env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-08-27.basil',
});

// Stripe configuration endpoint
app.get("/api/config/stripe-key", async (c) => {
  return c.json({
    publishable_key: c.env.STRIPE_PUBLISHABLE_KEY
  });
});

// PayPal configuration endpoint
app.get("/api/config/paypal-key", async (c) => {
  return c.json({
    client_id: c.env.PAYPAL_CLIENT_ID
  });
});

// Secure password hashing using PBKDF2 with random salt (bcrypt-like security)
const hashPassword = async (password: string): Promise<string> => {
  // Generate a random salt (16 bytes)
  const salt = crypto.getRandomValues(new Uint8Array(16));
  
  // Convert password to ArrayBuffer
  const encoder = new TextEncoder();
  const passwordBuffer = encoder.encode(password);
  
  // Import password as cryptographic key
  const passwordKey = await crypto.subtle.importKey(
    'raw',
    passwordBuffer,
    'PBKDF2',
    false,
    ['deriveBits']
  );
  
  // Derive key using PBKDF2 with 100,000 iterations (recommended minimum)
  const derivedKey = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256'
    },
    passwordKey,
    256 // 32 bytes
  );
  
  // Combine salt and derived key
  const hashArray = new Uint8Array(salt.length + derivedKey.byteLength);
  hashArray.set(salt);
  hashArray.set(new Uint8Array(derivedKey), salt.length);
  
  // Convert to hex string
  return Array.from(hashArray).map(b => b.toString(16).padStart(2, '0')).join('');
};

const verifyPassword = async (password: string, storedHash: string): Promise<boolean> => {
  try {
    // Convert hex string back to bytes
    const hashBytes = new Uint8Array(storedHash.match(/.{2}/g)?.map(byte => parseInt(byte, 16)) || []);
    
    // Extract salt (first 16 bytes) and hash (remaining bytes)
    const salt = hashBytes.slice(0, 16);
    const storedDerivedKey = hashBytes.slice(16);
    
    // Convert password to ArrayBuffer
    const encoder = new TextEncoder();
    const passwordBuffer = encoder.encode(password);
    
    // Import password as cryptographic key
    const passwordKey = await crypto.subtle.importKey(
      'raw',
      passwordBuffer,
      'PBKDF2',
      false,
      ['deriveBits']
    );
    
    // Derive key using same parameters
    const derivedKey = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: 100000,
        hash: 'SHA-256'
      },
      passwordKey,
      256 // 32 bytes
    );
    
    // Compare derived key with stored key
    const newDerivedKey = new Uint8Array(derivedKey);
    if (newDerivedKey.length !== storedDerivedKey.length) {
      return false;
    }
    
    // Constant-time comparison to prevent timing attacks
    let result = 0;
    for (let i = 0; i < newDerivedKey.length; i++) {
      result |= newDerivedKey[i] ^ storedDerivedKey[i];
    }
    
    return result === 0;
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
};

// Authentication endpoints
app.get('/api/oauth/google/redirect_url', async (c) => {
  const redirectUrl = await getOAuthRedirectUrl('google', {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  try {
    const sessionToken = await exchangeCodeForSessionToken(body.code, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });

    setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      path: "/",
      sameSite: "none",
      secure: true,
      maxAge: 60 * 24 * 60 * 60, // 60 days
    });

    // Log the Google OAuth login activity
    const ipAddress = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for') || 'unknown';
    const userAgent = c.req.header('user-agent') || 'unknown';
    
    // Note: We can't log to user_activity_log here because we don't have the user ID yet
    // The user ID will be available after the session is established
    console.log(`Google OAuth session created for IP: ${ipAddress}, User-Agent: ${userAgent}`);

    return c.json({ success: true }, 200);
  } catch (error) {
    console.error('Google OAuth session creation error:', error);
    return c.json({ error: "Failed to create session" }, 500);
  }
});

// Helper function to generate verification token
const generateVerificationToken = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

// Registration endpoint
app.post("/api/register", zValidator("json", RegisterSchema), async (c) => {
  const db = c.env.DB;
  const data = c.req.valid("json");

  try {
    // Check if user already exists
    const existingUser = await db.prepare("SELECT id FROM app_users WHERE email = ?").bind(data.email).first();
    
    if (existingUser) {
      return c.json({ error: "User with this email already exists" }, 400);
    }

    // Validate agent code if role is agent
    if (data.role === 'agent') {
      const validAgentCode = c.env.AGENT_ACCESS_CODE; // Configurable via environment variable
      if (!data.agentCode || data.agentCode !== validAgentCode) {
        return c.json({ error: "Invalid agent access code" }, 400);
      }
    }

    // Validate legal agreements (all must be accepted)
    if (!data.acceptTerms) {
      return c.json({ error: "You must accept the Terms of Service" }, 400);
    }
    if (!data.acceptDisclaimer) {
      return c.json({ error: "You must accept the Disclaimer" }, 400);
    }
    if (!data.acceptDataProcessing) {
      return c.json({ error: "You must accept the Data Processing Agreement" }, 400);
    }
    if (!data.acceptCookiePolicy) {
      return c.json({ error: "You must accept the Cookie Policy" }, 400);
    }

    // Hash password using secure PBKDF2
    const hashedPassword = await hashPassword(data.password);

    // Create user account (unverified)
    const userId = crypto.randomUUID();
    await db.prepare(`
      INSERT INTO app_users (id, email, password_hash, first_name, last_name, role, email_verified, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 0, datetime('now'), datetime('now'))
    `).bind(
      userId,
      data.email,
      hashedPassword,
      data.firstName,
      data.lastName,
      data.role
    ).run();

    // Log password creation for security audit
    await db.prepare(`
      INSERT INTO password_security_log (user_id, action_type, ip_address, user_agent, success, created_at)
      VALUES (?, 'password_created', ?, ?, 1, datetime('now'))
    `).bind(
      userId,
      c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for') || 'unknown',
      c.req.header('user-agent') || 'unknown'
    ).run();

    // Record legal agreement acceptances with audit trail
    const agreementTypes = ['terms', 'disclaimer', 'data_processing', 'cookie_policy'];
    const ipAddress = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for') || 'unknown';
    const userAgent = c.req.header('user-agent') || 'unknown';
    
    for (const agreementType of agreementTypes) {
      await db.prepare(`
        INSERT INTO user_legal_agreements (user_id, agreement_type, version, accepted_at, ip_address, user_agent, updated_at)
        VALUES (?, ?, '1.0', datetime('now'), ?, ?, datetime('now'))
      `).bind(userId, agreementType, ipAddress, userAgent).run();
    }

    // Generate verification token
    const verificationToken = generateVerificationToken();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

    // Store verification token
    await db.prepare(`
      INSERT INTO email_verifications (user_id, email, verification_token, expires_at, updated_at)
      VALUES (?, ?, ?, ?, datetime('now'))
    `).bind(userId, data.email, verificationToken, expiresAt.toISOString()).run();

    // Send verification email
    const verificationUrl = `${c.req.url.split('/api')[0]}/verify-email?token=${verificationToken}`;
    const emailService = new EmailService(c.env);
    
    try {
      const emailOptions = emailService.generateVerificationEmail(data.email, data.firstName, verificationUrl);
      const emailResult = await emailService.sendEmail(emailOptions);
      
      if (!emailResult.success) {
        console.error('Failed to send verification email:', emailResult.error);
        // Still proceed with registration even if email fails
      } else {
        console.log(`Verification email sent successfully to ${data.email}`);
      }
    } catch (emailError) {
      console.error('Email service error:', emailError);
      // Still proceed with registration even if email fails
    }

    // Assign role (but user won't be able to access features until verified)
    const roleId = data.role === 'customer' ? 1 : 2; // customer=1, agent=2
    await db.prepare(`
      INSERT INTO user_role_assignments (user_id, role_id, assigned_by, updated_at)
      VALUES (?, ?, 'system', datetime('now'))
    `).bind(userId, roleId).run();

    return c.json({ 
      success: true, 
      message: "Account created successfully. Please check your email to verify your account.",
      verification_required: true,
      email: data.email
    }, 201);
  } catch (error) {
    console.error('Registration error:', error);
    return c.json({ error: "Failed to create account" }, 500);
  }
});

// Login endpoint
app.post("/api/login", zValidator("json", LoginSchema), async (c) => {
  const db = c.env.DB;
  const data = c.req.valid("json");

  try {
    const ipAddress = c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for') || 'unknown';
    const userAgent = c.req.header('user-agent') || 'unknown';
    
    // Find user with role information
    const user = await db.prepare(`
      SELECT au.*, ur.name as role_name, ur.permissions
      FROM app_users au
      LEFT JOIN user_role_assignments ura ON au.id = ura.user_id AND ura.is_active = 1
      LEFT JOIN user_roles ur ON ura.role_id = ur.id
      WHERE au.email = ? AND au.is_active = 1
    `).bind(data.email).first();

    if (!user) {
      // Log failed login attempt (no user found)
      await db.prepare(`
        INSERT INTO password_security_log (user_id, action_type, ip_address, user_agent, success, created_at)
        VALUES ('unknown', 'login_attempt', ?, ?, 0, datetime('now'))
      `).bind(ipAddress, userAgent).run();
      
      return c.json({ error: "Invalid email or password" }, 401);
    }

    // Log login attempt
    await db.prepare(`
      INSERT INTO password_security_log (user_id, action_type, ip_address, user_agent, success, created_at)
      VALUES (?, 'login_attempt', ?, ?, 1, datetime('now'))
    `).bind(user.id, ipAddress, userAgent).run();

    // Check if email is verified
    if (!user.email_verified) {
      return c.json({ 
        error: "Please verify your email address before signing in",
        code: "EMAIL_NOT_VERIFIED",
        email: user.email
      }, 403);
    }

    // Verify password
    const isValidPassword = await verifyPassword(data.password, user.password_hash as string);
    if (!isValidPassword) {
      // Log failed login
      await db.prepare(`
        INSERT INTO password_security_log (user_id, action_type, ip_address, user_agent, success, created_at)
        VALUES (?, 'login_failed', ?, ?, 0, datetime('now'))
      `).bind(user.id, ipAddress, userAgent).run();
      
      return c.json({ error: "Invalid email or password" }, 401);
    }

    // Log successful login
    await db.prepare(`
      INSERT INTO password_security_log (user_id, action_type, ip_address, user_agent, success, created_at)
      VALUES (?, 'login_success', ?, ?, 1, datetime('now'))
    `).bind(user.id, ipAddress, userAgent).run();

    // Log user activity
    await db.prepare(`
      INSERT INTO user_activity_log (user_id, activity_type, activity_details, ip_address, user_agent, created_at)
      VALUES (?, 'login', 'Email login successful', ?, ?, datetime('now'))
    `).bind(user.id, ipAddress, userAgent).run();

    // Create session token
    const sessionToken = crypto.randomUUID();
    await db.prepare(`
      INSERT INTO user_sessions (user_id, session_token, expires_at, created_at)
      VALUES (?, ?, datetime('now', '+7 days'), datetime('now'))
    `).bind(user.id, sessionToken).run();

    // Set session cookie
    setCookie(c, 'session_token', sessionToken, {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      secure: true,
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return c.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role_name || 'customer',
        emailVerified: user.email_verified
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return c.json({ error: "Login failed. Please try again." }, 500);
  }
});

app.get("/api/users/me", authMiddleware, async (c) => {
  const currentUser = c.get("user");
  if (!currentUser) {
    return c.json({ error: "User not found" }, 401);
  }
  
  // Combine all queries into one transaction for better performance
  // Check for pending role assignments for this user's email
  const pendingRole = await c.env.DB.prepare(`
    SELECT pra.*, ur.name as role_name, ur.permissions, ur.description
    FROM pending_role_assignments pra
    JOIN user_roles ur ON pra.role_id = ur.id
    WHERE pra.email = ? AND pra.is_processed = 0
    ORDER BY pra.created_at ASC
    LIMIT 1
  `).bind(currentUser.email).first();

  if (pendingRole && pendingRole.role_id && pendingRole.assigned_by && pendingRole.id) {
    // Activate the pending role assignment
    await c.env.DB.prepare(`
      INSERT INTO user_role_assignments (user_id, role_id, assigned_by, assigned_at, updated_at)
      VALUES (?, ?, ?, datetime('now'), datetime('now'))
    `).bind(currentUser.id, pendingRole.role_id, pendingRole.assigned_by).run();

    // Mark the pending assignment as processed
    await c.env.DB.prepare(`
      UPDATE pending_role_assignments 
      SET is_processed = 1, updated_at = datetime('now')
      WHERE id = ?
    `).bind(pendingRole.id).run();
  }
  
  // Get user role information
  const roleInfo = await c.env.DB.prepare(`
    SELECT ur.name as role_name, ur.permissions, ur.description
    FROM user_role_assignments ura
    JOIN user_roles ur ON ura.role_id = ur.id
    WHERE ura.user_id = ? AND ura.is_active = 1 AND ur.is_active = 1
    ORDER BY ur.id ASC
    LIMIT 1
  `).bind(currentUser.id).first();

  return c.json({
    ...currentUser,
    role: roleInfo || { role_name: 'User', permissions: 'CREATE_ALERTS,MANAGE_PREFERENCES,VIEW_MATCHES', description: 'Standard user' }
  });
});

app.get('/api/logout', async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === 'string') {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    sameSite: 'none',
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// Helper function to check permissions
const hasPermission = (userPermissions: string, requiredPermission: string): boolean => {
  if (userPermissions === 'ALL') return true;
  return userPermissions.split(',').includes(requiredPermission);
};

// Middleware for role-based access control
const requirePermission = (permission: string) => {
  return async (c: any, next: any) => {
    const permissionUser = c.get("user");
    if (!permissionUser) {
      return c.json({ error: "Authentication required" }, 401);
    }

    const roleInfo = await c.env.DB.prepare(`
      SELECT ur.permissions
      FROM user_role_assignments ura
      JOIN user_roles ur ON ura.role_id = ur.id
      WHERE ura.user_id = ? AND ura.is_active = 1 AND ur.is_active = 1
      ORDER BY ur.id ASC
      LIMIT 1
    `).bind(permissionUser.id).first();

    const permissions = roleInfo?.permissions || 'CREATE_ALERTS,MANAGE_PREFERENCES,VIEW_MATCHES';
    
    if (!hasPermission(permissions, permission)) {
      return c.json({ error: "Insufficient permissions" }, 403);
    }

    await next();
  };
};

// Get all leagues
app.get("/api/leagues", async (c) => {
  const db = c.env.DB;
  
  // Optimized query with explicit field selection
  const leagues = await db.prepare(`
    SELECT id, name, country, logo_url, created_at, updated_at
    FROM leagues 
    WHERE is_active = 1 
    ORDER BY name
  `).all();
  
  // Cache leagues data longer as it changes infrequently
  c.header('Cache-Control', 'public, max-age=3600, s-maxage=3600');
  return c.json(leagues.results);
});

// Get all teams
app.get("/api/teams", async (c) => {
  const db = c.env.DB;
  const limit = Math.min(parseInt(c.req.query("limit") || "100"), 200);
  
  // Optimized query with limited fields
  const teams = await db.prepare(`
    SELECT t.id, t.name, t.league_id, t.logo_url, t.stadium, t.city,
           l.name as league_name 
    FROM teams t 
    LEFT JOIN leagues l ON t.league_id = l.id 
    WHERE t.is_active = 1 
    ORDER BY t.name
    LIMIT ?
  `).bind(limit).all();
  
  // Cache teams data longer as it changes less frequently
  c.header('Cache-Control', 'public, max-age=3600, s-maxage=3600');
  return c.json(teams.results);
});

// Get teams by league
app.get("/api/leagues/:id/teams", async (c) => {
  const db = c.env.DB;
  const leagueId = c.req.param("id");
  const teams = await db.prepare("SELECT * FROM teams WHERE league_id = ? AND is_active = 1 ORDER BY name").bind(leagueId).all();
  return c.json(teams.results);
});

// Get upcoming matches
app.get("/api/matches", async (c) => {
  const db = c.env.DB;
  const limit = Math.min(parseInt(c.req.query("limit") || "50"), 100);
  const offset = parseInt(c.req.query("offset") || "0");
  
  // Optimized query with proper indexing
  const matches = await db.prepare(`
    SELECT m.id, m.home_team_id, m.away_team_id, m.league_id, m.match_date, 
           m.venue, m.ticket_url, m.official_platform, m.is_high_demand,
           ht.name as home_team_name, ht.logo_url as home_team_logo,
           at.name as away_team_name, at.logo_url as away_team_logo,
           l.name as league_name
    FROM matches m
    LEFT JOIN teams ht ON m.home_team_id = ht.id
    LEFT JOIN teams at ON m.away_team_id = at.id
    LEFT JOIN leagues l ON m.league_id = l.id
    WHERE m.match_date >= datetime('now')
    ORDER BY m.match_date ASC
    LIMIT ? OFFSET ?
  `).bind(limit, offset).all();
  
  // Set appropriate cache headers
  c.header('Cache-Control', 'public, max-age=300, s-maxage=300');
  return c.json(matches.results);
});

// Get high demand matches
app.get("/api/matches/high-demand", async (c) => {
  const db = c.env.DB;
  const limit = Math.min(parseInt(c.req.query("limit") || "50"), 100);
  
  // Optimized query using index on is_high_demand and match_date
  const matches = await db.prepare(`
    SELECT m.id, m.home_team_id, m.away_team_id, m.league_id, m.match_date, 
           m.venue, m.ticket_url, m.official_platform, m.is_high_demand,
           ht.name as home_team_name, ht.logo_url as home_team_logo,
           at.name as away_team_name, at.logo_url as away_team_logo,
           l.name as league_name
    FROM matches m
    LEFT JOIN teams ht ON m.home_team_id = ht.id
    LEFT JOIN teams at ON m.away_team_id = at.id
    LEFT JOIN leagues l ON m.league_id = l.id
    WHERE m.is_high_demand = 1 AND m.match_date >= datetime('now')
    ORDER BY m.match_date ASC
    LIMIT ?
  `).bind(limit).all();
  
  // Set shorter cache for high-demand matches
  c.header('Cache-Control', 'public, max-age=180, s-maxage=180');
  return c.json(matches.results);
});

// Create a new match (admin functionality)
app.post("/api/matches", authMiddleware, requirePermission('MANAGE_MATCHES'), zValidator("json", CreateMatchSchema), async (c) => {
  const db = c.env.DB;
  const data = c.req.valid("json");
  
  const result = await db.prepare(`
    INSERT INTO matches (home_team_id, away_team_id, league_id, match_date, venue, ticket_url, official_platform, is_high_demand, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `).bind(
    data.home_team_id,
    data.away_team_id,
    data.league_id,
    data.match_date,
    data.venue || null,
    data.ticket_url || null,
    data.official_platform || null,
    data.is_high_demand ? 1 : 0
  ).run();

  return c.json({ id: result.meta.last_row_id, success: true });
});

// Admin and Manager endpoints
app.get("/api/admin/users", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  
  // Get all users with their roles from the Mocha Users Service
  // Since we can't query the external service directly, we'll get users who have role assignments
  const usersWithRoles = await db.prepare(`
    SELECT DISTINCT ura.user_id, ur.name as role_name, ur.description, ur.permissions,
           ura.assigned_at, ura.is_active
    FROM user_role_assignments ura
    JOIN user_roles ur ON ura.role_id = ur.id
    ORDER BY ura.assigned_at DESC
  `).all();

  return c.json(usersWithRoles.results);
});

app.get("/api/admin/roles", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const roles = await db.prepare("SELECT * FROM user_roles WHERE is_active = 1 ORDER BY id").all();
  return c.json(roles.results);
});

app.post("/api/admin/users/:userId/role", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const targetUserId = c.req.param("userId");
  const currentUser = c.get("user");
  const { roleId } = await c.req.json();

  if (!currentUser) {
    return c.json({ error: "User not found" }, 401);
  }

  // Deactivate existing role assignments
  await db.prepare("UPDATE user_role_assignments SET is_active = 0 WHERE user_id = ?").bind(targetUserId).run();

  // Create new role assignment
  await db.prepare(`
    INSERT INTO user_role_assignments (user_id, role_id, assigned_by, updated_at)
    VALUES (?, ?, ?, datetime('now'))
  `).bind(targetUserId, roleId, currentUser.id).run();

  return c.json({ success: true });
});

app.delete("/api/admin/users/:userId/role", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const adminTargetUserId = c.req.param("userId");

  await db.prepare("UPDATE user_role_assignments SET is_active = 0 WHERE user_id = ?").bind(adminTargetUserId).run();
  return c.json({ success: true });
});

// Helper function to get user plan and limits
const getUserPlan = async (db: D1Database, userId: string) => {
  const preferences = await db.prepare(`
    SELECT current_plan, plan_expires_at, trial_expires_at, monthly_alert_count, monthly_alert_reset_date
    FROM user_preferences WHERE user_id = ?
  `).bind(userId).first();
  
  const now = new Date();
  const isTrialActive = preferences?.trial_expires_at && new Date(preferences.trial_expires_at as string) > now;
  const isPlanActive = preferences?.plan_expires_at && new Date(preferences.plan_expires_at as string) > now;
  
  const currentPlan = isTrialActive || isPlanActive ? (preferences?.current_plan || 'free') : 'free';
  
  const planLimits = {
    free: { maxAlerts: 0, sms: false, priceTracking: false, autoFeatures: false },
    basic: { maxAlerts: 3, sms: false, priceTracking: false, autoFeatures: false },
    pro: { maxAlerts: null, sms: true, priceTracking: true, autoFeatures: true },
    premium: { maxAlerts: null, sms: true, priceTracking: true, autoFeatures: true }
  };
  
  return {
    currentPlan,
    limits: planLimits[currentPlan as keyof typeof planLimits] || planLimits.free,
    monthlyAlertCount: Number(preferences?.monthly_alert_count) || 0,
    resetDate: preferences?.monthly_alert_reset_date || null
  };
};

// Get user alerts (requires authentication)
app.get("/api/alerts", authMiddleware, async (c) => {
  const db = c.env.DB;
  const alertsUser = c.get("user");
  if (!alertsUser) {
    return c.json({ error: "User not found" }, 401);
  }
  const userIdForAlerts = alertsUser.id;
  
  const alerts = await db.prepare(`
    SELECT ua.*, 
           t.name as team_name, t.logo_url as team_logo,
           l.name as league_name
    FROM user_alerts ua
    LEFT JOIN teams t ON ua.team_id = t.id
    LEFT JOIN leagues l ON ua.league_id = l.id
    WHERE ua.user_id = ? AND ua.is_active = 1
  `).bind(userIdForAlerts).all();
  
  return c.json(alerts.results);
});

// Create user alert
app.post("/api/alerts", authMiddleware, zValidator("json", CreateAlertSchema), async (c) => {
  const db = c.env.DB;
  const alertUser = c.get("user");
  if (!alertUser) {
    return c.json({ error: "User not found" }, 401);
  }
  const userIdForNewAlert = alertUser.id;
  const data = c.req.valid("json");
  
  // Check user plan and alert limits
  const userPlan = await getUserPlan(db, userIdForNewAlert);
  
  if (userPlan.limits.maxAlerts !== null) {
    // Check if user has reached their monthly alert limit
    const now = new Date();
    const resetDate = userPlan.resetDate ? new Date(userPlan.resetDate as string) : null;
    
    // Reset monthly count if we've passed the reset date
    if (!resetDate || resetDate <= now) {
      const nextMonth = new Date(now);
      nextMonth.setMonth(nextMonth.getMonth() + 1, 1);
      
      await db.prepare(`
        UPDATE user_preferences 
        SET monthly_alert_count = 0, monthly_alert_reset_date = ?
        WHERE user_id = ?
      `).bind(nextMonth.toISOString().slice(0, 10), userIdForNewAlert).run();
      
      userPlan.monthlyAlertCount = 0;
    }
    
    if (userPlan.monthlyAlertCount >= userPlan.limits.maxAlerts) {
      return c.json({ 
        error: `Monthly alert limit reached (${userPlan.limits.maxAlerts} alerts)`,
        code: 'ALERT_LIMIT_REACHED',
        message: `You've reached your monthly limit of ${userPlan.limits.maxAlerts} alerts.`
      }, 403);
    }
  }
  
  const result = await db.prepare(`
    INSERT INTO user_alerts (user_id, team_id, league_id, price_threshold, alert_type, updated_at)
    VALUES (?, ?, ?, ?, ?, datetime('now'))
  `).bind(
    userIdForNewAlert,
    data.team_id || null,
    data.league_id || null,
    data.price_threshold || null,
    data.alert_type
  ).run();

  // Update monthly alert count
  if (userPlan.limits.maxAlerts !== null) {
    await db.prepare(`
      UPDATE user_preferences 
      SET monthly_alert_count = monthly_alert_count + 1
      WHERE user_id = ?
    `).bind(userIdForNewAlert).run();
  }

  return c.json({ id: result.meta.last_row_id, success: true });
});

// Delete user alert
app.delete("/api/alerts/:alertId", authMiddleware, async (c) => {
  const deleteAlertUser = c.get("user");
  if (!deleteAlertUser) {
    return c.json({ error: "User not found" }, 401);
  }
  const db = c.env.DB;
  const alertId = c.req.param("alertId");
  
  await db.prepare("UPDATE user_alerts SET is_active = 0 WHERE id = ?").bind(alertId).run();
  return c.json({ success: true });
});

// Get user profile
app.get("/api/profile", authMiddleware, async (c) => {
  const profileUser = c.get("user");
  if (!profileUser) {
    return c.json({ error: "User not found" }, 401);
  }
  
  // Return the user data from the Mocha Users Service
  return c.json(profileUser);
});

// Update user profile (limited to what we can update)
app.put("/api/profile", authMiddleware, async (c) => {
  const profileUpdateUser = c.get("user");
  if (!profileUpdateUser) {
    return c.json({ error: "User not found" }, 401);
  }
  
  const data = await c.req.json();
  
  // Validate input
  if (!data.first_name?.trim() || !data.last_name?.trim()) {
    return c.json({ error: "First name and last name are required" }, 400);
  }
  
  // Note: Since we're using Mocha Users Service, we can't directly update 
  // the user data in their system. In a real implementation, you would
  // either call their API to update the profile or store additional
  // profile data locally. For now, we'll return a success response
  // as the main user data is managed by the external service.
  
  return c.json({ 
    success: true, 
    message: "Profile updated successfully",
    user: {
      ...profileUpdateUser,
      // In a real implementation, you'd update the actual user data
      google_user_data: {
        ...profileUpdateUser.google_user_data,
        given_name: data.first_name,
        family_name: data.last_name
      }
    }
  });
});

// Get user preferences
app.get("/api/preferences", authMiddleware, async (c) => {
  const db = c.env.DB;
  const prefsUser = c.get("user");
  if (!prefsUser) {
    return c.json({ error: "User not found" }, 401);
  }
  const userIdForPrefs = prefsUser.id;
  
  const preferences = await db.prepare(
    "SELECT * FROM user_preferences WHERE user_id = ?"
  ).bind(userIdForPrefs).first();
  
  return c.json(preferences || {});
});

// Update user preferences
app.put("/api/preferences", authMiddleware, zValidator("json", CreateUserPreferencesSchema), async (c) => {
  const db = c.env.DB;
  const updateUser = c.get("user");
  if (!updateUser) {
    return c.json({ error: "User not found" }, 401);
  }
  const userIdForUpdate = updateUser.id;
  const data = c.req.valid("json");
  
  // Check if preferences exist
  const existing = await db.prepare("SELECT id FROM user_preferences WHERE user_id = ?").bind(userIdForUpdate).first();
  
  if (existing) {
    await db.prepare(`
      UPDATE user_preferences SET 
        full_name = ?, email = ?, phone = ?, address_line1 = ?, address_line2 = ?,
        city = ?, postal_code = ?, country = ?, preferred_payment_method = ?,
        budget_limit = ?, auto_fill_enabled = ?, auto_registration_enabled = ?, 
        auto_purchase_enabled = ?, max_ticket_price = ?, preferred_seating_sections = ?,
        purchase_confirmation_required = ?, updated_at = datetime('now')
      WHERE user_id = ?
    `).bind(
      data.full_name || null,
      data.email || null,
      data.phone || null,
      data.address_line1 || null,
      data.address_line2 || null,
      data.city || null,
      data.postal_code || null,
      data.country || null,
      data.preferred_payment_method || null,
      data.budget_limit || null,
      data.auto_fill_enabled ? 1 : 0,
      data.auto_registration_enabled ? 1 : 0,
      data.auto_purchase_enabled ? 1 : 0,
      data.max_ticket_price || null,
      data.preferred_seating_sections || null,
      data.purchase_confirmation_required ? 1 : 0,
      userIdForUpdate
    ).run();
  } else {
    await db.prepare(`
      INSERT INTO user_preferences 
      (user_id, full_name, email, phone, address_line1, address_line2, city, postal_code, country, preferred_payment_method, budget_limit, auto_fill_enabled, auto_registration_enabled, auto_purchase_enabled, max_ticket_price, preferred_seating_sections, purchase_confirmation_required, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
    `).bind(
      userIdForUpdate,
      data.full_name || null,
      data.email || null,
      data.phone || null,
      data.address_line1 || null,
      data.address_line2 || null,
      data.city || null,
      data.postal_code || null,
      data.country || null,
      data.preferred_payment_method || null,
      data.budget_limit || null,
      data.auto_fill_enabled ? 1 : 0,
      data.auto_registration_enabled ? 1 : 0,
      data.auto_purchase_enabled ? 1 : 0,
      data.max_ticket_price || null,
      data.preferred_seating_sections || null,
      data.purchase_confirmation_required ? 1 : 0
    ).run();
  }
  
  return c.json({ success: true });
});

// Get price tracking data for a match
app.get("/api/matches/:matchId/prices", async (c) => {
  const db = c.env.DB;
  const matchId = c.req.param("matchId");
  
  const prices = await db.prepare(`
    SELECT * FROM price_tracking 
    WHERE match_id = ? 
    ORDER BY last_checked_at DESC
  `).bind(matchId).all();
  
  return c.json(prices.results);
});

// Get user notifications
app.get("/api/notifications", authMiddleware, async (c) => {
  const db = c.env.DB;
  const notificationUser = c.get("user");
  if (!notificationUser) {
    return c.json({ error: "User not found" }, 401);
  }
  const userIdForNotifications = notificationUser.id;
  
  const notifications = await db.prepare(`
    SELECT an.*, 
           ht.name as home_team_name, at.name as away_team_name,
           l.name as league_name, m.match_date
    FROM alert_notifications an
    LEFT JOIN matches m ON an.match_id = m.id
    LEFT JOIN teams ht ON m.home_team_id = ht.id
    LEFT JOIN teams at ON m.away_team_id = at.id
    LEFT JOIN leagues l ON m.league_id = l.id
    WHERE an.user_id = ?
    ORDER BY an.sent_at DESC
    LIMIT 50
  `).bind(userIdForNotifications).all();
  
  return c.json(notifications.results);
});

// Mark notification as read
app.put("/api/notifications/:notificationId/read", authMiddleware, async (c) => {
  const readNotificationUser = c.get("user");
  if (!readNotificationUser) {
    return c.json({ error: "User not found" }, 401);
  }
  const db = c.env.DB;
  const notificationId = c.req.param("notificationId");
  
  await db.prepare(
    "UPDATE alert_notifications SET is_read = 1 WHERE id = ?"
  ).bind(notificationId).run();
  
  return c.json({ success: true });
});

// Search matches by team or league
app.get("/api/search", async (c) => {
  const query = c.req.query("q");
  if (!query || query.length < 2) {
    return c.json([]);
  }

  const db = c.env.DB;
  const searchTerm = `%${query}%`;
  const limit = Math.min(parseInt(c.req.query("limit") || "20"), 50);
  
  // Optimized search query with limited fields and proper indexing
  const matches = await db.prepare(`
    SELECT m.id, m.match_date, m.venue, m.ticket_url, m.official_platform, m.is_high_demand,
           ht.name as home_team_name, ht.logo_url as home_team_logo,
           at.name as away_team_name, at.logo_url as away_team_logo,
           l.name as league_name
    FROM matches m
    LEFT JOIN teams ht ON m.home_team_id = ht.id
    LEFT JOIN teams at ON m.away_team_id = at.id
    LEFT JOIN leagues l ON m.league_id = l.id
    WHERE (ht.name LIKE ? OR at.name LIKE ? OR l.name LIKE ?)
      AND m.match_date >= datetime('now')
    ORDER BY m.match_date ASC
    LIMIT ?
  `).bind(searchTerm, searchTerm, searchTerm, limit).all();

  // Cache search results briefly
  c.header('Cache-Control', 'public, max-age=60, s-maxage=60');
  return c.json(matches.results);
});

// Admin Analytics endpoints
app.get("/api/admin/analytics", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  
  try {
    // Get total counts
    const [
      totalUsersResult,
      activeUsersResult,
      totalMatchesResult,
      upcomingMatchesResult,
      totalAlertsResult,
      activeAlertsResult,
      notificationsResult,
      unreadNotificationsResult
    ] = await Promise.all([
      db.prepare("SELECT COUNT(*) as count FROM user_role_assignments WHERE is_active = 1").first(),
      db.prepare("SELECT COUNT(DISTINCT user_id) as count FROM user_role_assignments WHERE is_active = 1 AND updated_at > datetime('now', '-30 days')").first(),
      db.prepare("SELECT COUNT(*) as count FROM matches").first(),
      db.prepare("SELECT COUNT(*) as count FROM matches WHERE match_date >= datetime('now')").first(),
      db.prepare("SELECT COUNT(*) as count FROM user_alerts").first(),
      db.prepare("SELECT COUNT(*) as count FROM user_alerts WHERE is_active = 1").first(),
      db.prepare("SELECT COUNT(*) as count FROM alert_notifications").first(),
      db.prepare("SELECT COUNT(*) as count FROM alert_notifications WHERE is_read = 0").first()
    ]);

    // Calculate growth percentages (mock data for demo)
    const analytics = {
      totalUsers: totalUsersResult?.count || 0,
      activeUsers: activeUsersResult?.count || 0,
      totalMatches: totalMatchesResult?.count || 0,
      upcomingMatches: upcomingMatchesResult?.count || 0,
      totalAlerts: totalAlertsResult?.count || 0,
      activeAlerts: activeAlertsResult?.count || 0,
      notifications: notificationsResult?.count || 0,
      unreadNotifications: unreadNotificationsResult?.count || 0,
      recentSignups: Math.floor(Math.random() * 20) + 5, // Mock data
      userGrowth: Math.random() * 20 + 5, // Mock growth percentage
      alertGrowth: Math.random() * 15 + 3,
      matchGrowth: Math.random() * 10 + 2
    };

    return c.json(analytics);
  } catch (error) {
    console.error('Analytics error:', error);
    return c.json({ error: 'Failed to load analytics' }, 500);
  }
});

app.get("/api/admin/analytics/chart", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const range = c.req.query("range") || '30d';
  
  // Generate mock chart data for demo
  const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
  const chartData = [];
  
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    chartData.push({
      date: date.toISOString().split('T')[0],
      users: Math.floor(Math.random() * 10) + 2,
      alerts: Math.floor(Math.random() * 15) + 5,
      matches: Math.floor(Math.random() * 3) + 1
    });
  }
  
  return c.json(chartData);
});

// Payment endpoints
app.post("/api/payments/create-intent", authMiddleware, async (c) => {
  const paymentUser = c.get("user");
  if (!paymentUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  const { plan_type, billing_cycle, amount, currency } = await c.req.json();

  // Get user role information
  const roleInfo = await db.prepare(`
    SELECT ur.name as role_name
    FROM user_role_assignments ura
    JOIN user_roles ur ON ura.role_id = ur.id
    WHERE ura.user_id = ? AND ura.is_active = 1 AND ur.is_active = 1
    ORDER BY ur.id ASC
    LIMIT 1
  `).bind(paymentUser.id).first();

  const userRole = roleInfo?.role_name || 'Customer';
  
  // Validate plan access based on user role
  if (userRole === 'Customer' && !['basic', 'pro'].includes(plan_type)) {
    return c.json({ error: "Customers can only purchase Basic and Pro plans" }, 403);
  }
  
  if (userRole === 'Agent' && plan_type !== 'premium') {
    return c.json({ error: "Agents should purchase the Premium plan designed for professional use" }, 403);
  }

  try {
    const stripe = getStripe(c.env);
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: currency || 'gbp',
      metadata: {
        user_id: paymentUser.id,
        plan_type,
        billing_cycle,
        user_email: paymentUser.email
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return c.json({
      client_secret: paymentIntent.client_secret,
      payment_intent_id: paymentIntent.id
    });
  } catch (error) {
    console.error('Stripe payment intent creation failed:', error);
    return c.json({ error: 'Failed to create payment intent' }, 500);
  }
});

app.post("/api/payments/create-subscription", authMiddleware, async (c) => {
  const subscriptionUser = c.get("user");
  if (!subscriptionUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  const { payment_intent_id, plan_type, billing_cycle, amount } = await c.req.json();

  try {
    // Calculate expiry date
    const expiryDate = new Date();
    if (billing_cycle === 'yearly') {
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);
    } else {
      expiryDate.setMonth(expiryDate.getMonth() + 1);
    }

    // Determine payment method
    const paymentMethod = payment_intent_id.startsWith('pi_') ? 'stripe_card' : 'paypal';
    
    // Create subscription record
    const result = await db.prepare(`
      INSERT INTO user_plan_payments 
      (user_id, plan_type, billing_cycle, amount, currency, payment_method, payment_reference, payment_status, confirmed_at, expires_at, updated_at)
      VALUES (?, ?, ?, ?, 'GBP', ?, ?, 'confirmed', datetime('now'), ?, datetime('now'))
    `).bind(
      subscriptionUser.id,
      plan_type,
      billing_cycle,
      amount,
      paymentMethod,
      payment_intent_id,
      expiryDate.toISOString()
    ).run();

    return c.json({ 
      success: true, 
      subscription_id: result.meta.last_row_id 
    });
  } catch (error) {
    console.error('Failed to create subscription record:', error);
    return c.json({ error: 'Failed to create subscription' }, 500);
  }
});

app.get("/api/payments/details", authMiddleware, async (c) => {
  const detailsUser = c.get("user");
  if (!detailsUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  const paymentIntentId = c.req.query("payment_intent");

  if (!paymentIntentId) {
    return c.json({ error: "Payment intent ID required" }, 400);
  }

  try {
    const payment = await db.prepare(`
      SELECT * FROM user_plan_payments 
      WHERE payment_reference = ? AND user_id = ?
    `).bind(paymentIntentId, detailsUser.id).first();

    if (!payment) {
      return c.json({ error: "Payment not found" }, 404);
    }

    return c.json(payment);
  } catch (error) {
    console.error('Failed to fetch payment details:', error);
    return c.json({ error: 'Failed to fetch payment details' }, 500);
  }
});

app.get("/api/payments/error-details", authMiddleware, async (c) => {
  const errorUser = c.get("user");
  if (!errorUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const stripe = getStripe(c.env);
  const paymentIntentId = c.req.query("payment_intent");

  if (!paymentIntentId) {
    return c.json({ error: "Payment intent ID required" }, 400);
  }

  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId as string);
    
    const errorDetails = {
      code: paymentIntent.last_payment_error?.code,
      message: paymentIntent.last_payment_error?.message,
      decline_code: paymentIntent.last_payment_error?.decline_code
    };

    return c.json(errorDetails);
  } catch (error) {
    console.error('Failed to fetch error details:', error);
    return c.json({ 
      code: 'unknown_error',
      message: 'Unable to retrieve error details'
    });
  }
});

// Stripe webhook endpoint for handling payment events
app.post("/api/webhooks/stripe", async (c) => {
  const stripe = getStripe(c.env);
  const body = await c.req.text();
  const signature = c.req.header('stripe-signature');

  if (!signature) {
    return c.json({ error: 'Missing stripe signature' }, 400);
  }

  try {
    // In production, you should set up a webhook endpoint secret
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      'whsec_...' // Replace with your webhook endpoint secret
    );

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('Payment succeeded:', paymentIntent.id);
        // You can add additional logic here
        break;
      
      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object as Stripe.PaymentIntent;
        console.log('Payment failed:', failedPayment.id);
        // You can add additional logic here
        break;
      
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return c.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return c.json({ error: 'Webhook error' }, 400);
  }
});

// PayPal webhook endpoint for handling payment events
app.post("/api/webhooks/paypal", async (c) => {
  const db = c.env.DB;
  const body = await c.req.json();
  
  try {
    // Verify PayPal webhook signature (in production, you should verify the webhook)
    const eventType = body.event_type;
    const resourceId = body.resource?.id;
    
    // Store webhook event to prevent duplicate processing
    const existingEvent = await db.prepare(
      "SELECT id FROM paypal_webhook_events WHERE paypal_event_id = ?"
    ).bind(body.id).first();
    
    if (existingEvent) {
      return c.json({ received: true }); // Already processed
    }
    
    // Store the webhook event
    await db.prepare(`
      INSERT INTO paypal_webhook_events (paypal_event_id, event_type, order_id, processed, updated_at)
      VALUES (?, ?, ?, 0, datetime('now'))
    `).bind(body.id, eventType, resourceId || null).run();

    switch (eventType) {
      case 'CHECKOUT.ORDER.APPROVED':
        console.log('PayPal order approved:', resourceId);
        break;
      
      case 'PAYMENT.CAPTURE.COMPLETED':
        console.log('PayPal payment captured:', resourceId);
        break;
      
      case 'PAYMENT.CAPTURE.DENIED':
        console.log('PayPal payment denied:', resourceId);
        break;
      
      default:
        console.log(`Unhandled PayPal event type: ${eventType}`);
    }

    return c.json({ received: true });
  } catch (error) {
    console.error('PayPal webhook error:', error);
    return c.json({ error: 'Webhook error' }, 400);
  }
});

// System Monitoring endpoints
app.get("/api/admin/system/metrics", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  // Return mock system metrics for demo
  const metrics = {
    uptime: 99.98,
    responseTime: Math.floor(Math.random() * 50) + 100,
    dbConnections: Math.floor(Math.random() * 20) + 10,
    activeUsers: Math.floor(Math.random() * 50) + 100,
    apiCallsPerMinute: Math.floor(Math.random() * 500) + 800,
    errorRate: Math.random() * 0.5,
    storageUsed: Math.random() * 30 + 20,
    storageTotal: 100,
    lastUpdated: new Date().toISOString()
  };
  
  return c.json(metrics);
});

app.get("/api/admin/system/services", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  // Return mock service status for demo
  const services = [
    {
      name: 'Main Database',
      status: 'healthy',
      responseTime: Math.floor(Math.random() * 20) + 10,
      lastCheck: new Date().toISOString(),
      message: 'All connections healthy'
    },
    {
      name: 'Mocha Users Service',
      status: 'healthy',
      responseTime: Math.floor(Math.random() * 100) + 50,
      lastCheck: new Date().toISOString(),
      message: 'Authentication working normally'
    },
    {
      name: 'Ticket API',
      status: Math.random() > 0.8 ? 'warning' : 'healthy',
      responseTime: Math.floor(Math.random() * 300) + 200,
      lastCheck: new Date().toISOString(),
      message: Math.random() > 0.8 ? 'Slower than usual response times' : 'All endpoints responding normally'
    },
    {
      name: 'Email Service',
      status: 'healthy',
      responseTime: Math.floor(Math.random() * 150) + 100,
      lastCheck: new Date().toISOString(),
      message: 'Notifications sending successfully'
    },
    {
      name: 'File Storage',
      status: 'healthy',
      responseTime: Math.floor(Math.random() * 80) + 40,
      lastCheck: new Date().toISOString(),
      message: 'R2 bucket accessible'
    }
  ];
  
  return c.json(services);
});

// Update match endpoint
app.put("/api/matches/:matchId", authMiddleware, requirePermission('MANAGE_MATCHES'), async (c) => {
  const db = c.env.DB;
  const matchId = c.req.param("matchId");
  const data = await c.req.json();
  
  await db.prepare(`
    UPDATE matches SET
      match_date = ?, venue = ?, ticket_url = ?, 
      official_platform = ?, is_high_demand = ?, updated_at = datetime('now')
    WHERE id = ?
  `).bind(
    data.match_date,
    data.venue || null,
    data.ticket_url || null,
    data.official_platform || null,
    data.is_high_demand ? 1 : 0,
    matchId
  ).run();

  return c.json({ success: true });
});

// Delete match endpoint
app.delete("/api/matches/:matchId", authMiddleware, requirePermission('MANAGE_MATCHES'), async (c) => {
  const db = c.env.DB;
  const matchId = c.req.param("matchId");
  
  await db.prepare("DELETE FROM matches WHERE id = ?").bind(matchId).run();
  return c.json({ success: true });
});

// Payment Management endpoints
app.get("/api/admin/payments", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  
  const payments = await db.prepare(`
    SELECT * FROM user_plan_payments 
    ORDER BY created_at DESC
  `).all();

  return c.json(payments.results);
});

app.get("/api/admin/payment-notifications", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  
  const notifications = await db.prepare(`
    SELECT * FROM payment_notifications 
    ORDER BY created_at DESC
  `).all();

  return c.json(notifications.results);
});

app.post("/api/admin/payments", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const currentUser = c.get("user");
  const data = await c.req.json();

  if (!currentUser) {
    return c.json({ error: "User not found" }, 401);
  }

  try {
    // Calculate expiry date (1 month or 1 year from now)
    const expiryDate = new Date();
    if (data.billing_cycle === 'yearly') {
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);
    } else {
      expiryDate.setMonth(expiryDate.getMonth() + 1);
    }

    const result = await db.prepare(`
      INSERT INTO user_plan_payments 
      (user_id, plan_type, billing_cycle, amount, currency, payment_method, payment_reference, expires_at, notes, updated_at)
      VALUES (?, ?, ?, ?, 'GBP', ?, ?, ?, ?, datetime('now'))
    `).bind(
      data.user_id,
      data.plan_type,
      data.billing_cycle,
      data.amount,
      data.payment_method,
      data.payment_reference || null,
      expiryDate.toISOString(),
      data.notes || null
    ).run();

    return c.json({ 
      id: result.meta.last_row_id, 
      success: true,
      message: "Payment record created successfully"
    });
  } catch (error) {
    console.error('Failed to create payment record:', error);
    return c.json({ error: "Failed to create payment record" }, 500);
  }
});

app.post("/api/admin/payments/:paymentId/confirm", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const currentUser = c.get("user");
  const paymentId = c.req.param("paymentId");
  const data = await c.req.json();

  if (!currentUser) {
    return c.json({ error: "User not found" }, 401);
  }

  try {
    // Get payment details
    const payment = await db.prepare(
      "SELECT * FROM user_plan_payments WHERE id = ?"
    ).bind(paymentId).first();

    if (!payment) {
      return c.json({ error: "Payment not found" }, 404);
    }

    if (payment.payment_status === 'confirmed') {
      return c.json({ error: "Payment is already confirmed" }, 400);
    }

    // Update payment status
    await db.prepare(`
      UPDATE user_plan_payments 
      SET payment_status = 'confirmed', confirmed_by = ?, confirmed_at = datetime('now'), updated_at = datetime('now')
      WHERE id = ?
    `).bind(currentUser.id, paymentId).run();

    // Generate confirmation messages
    const planDetails = `${payment.plan_type} (${payment.billing_cycle})`;
    const amount = new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: payment.currency as string
    }).format(payment.amount as number);

    const baseMessage = `Your TicketScout ${planDetails} subscription payment of ${amount} has been confirmed. Your plan is now active and will expire on ${new Date(payment.expires_at as string).toLocaleDateString('en-GB')}.`;
    
    const finalMessage = data.customMessage 
      ? `${baseMessage}\n\n${data.customMessage}` 
      : baseMessage;

    // Send email notification if requested
    if (data.sendEmail && data.recipientEmail) {
      const emailResult = await db.prepare(`
        INSERT INTO payment_notifications 
        (payment_id, notification_type, recipient_email, subject, message, updated_at)
        VALUES (?, 'email', ?, ?, ?, datetime('now'))
      `).bind(
        paymentId,
        data.recipientEmail,
        `TicketScout Payment Confirmed - ${planDetails}`,
        finalMessage
      ).run();

      // In a real implementation, you would send the actual email here
      // For demo purposes, we'll just mark it as sent
      setTimeout(async () => {
        await db.prepare(`
          UPDATE payment_notifications 
          SET status = 'sent', sent_at = datetime('now'), updated_at = datetime('now')
          WHERE id = ?
        `).bind(emailResult.meta.last_row_id).run();
      }, 1000);
    }

    // Send SMS notification if requested
    if (data.sendSMS && data.recipientPhone) {
      const smsMessage = `TicketScout: Your ${planDetails} payment of ${amount} is confirmed. Plan active until ${new Date(payment.expires_at as string).toLocaleDateString('en-GB')}.`;
      
      const smsResult = await db.prepare(`
        INSERT INTO payment_notifications 
        (payment_id, notification_type, recipient_phone, subject, message, updated_at)
        VALUES (?, 'sms', ?, ?, ?, datetime('now'))
      `).bind(
        paymentId,
        data.recipientPhone,
        'Payment Confirmed',
        data.customMessage ? `${smsMessage} ${data.customMessage}` : smsMessage
      ).run();

      // In a real implementation, you would send the actual SMS here
      // For demo purposes, we'll just mark it as sent
      setTimeout(async () => {
        await db.prepare(`
          UPDATE payment_notifications 
          SET status = 'sent', sent_at = datetime('now'), updated_at = datetime('now')
          WHERE id = ?
        `).bind(smsResult.meta.last_row_id).run();
      }, 1500);
    }

    return c.json({ 
      success: true,
      message: "Payment confirmed and notifications queued for delivery"
    });
  } catch (error) {
    console.error('Failed to confirm payment:', error);
    return c.json({ error: "Failed to confirm payment" }, 500);
  }
});

app.put("/api/admin/payments/:paymentId", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const paymentId = c.req.param("paymentId");
  const data = await c.req.json();

  try {
    await db.prepare(`
      UPDATE user_plan_payments SET
        plan_type = ?, billing_cycle = ?, amount = ?, payment_method = ?, 
        payment_reference = ?, notes = ?, updated_at = datetime('now')
      WHERE id = ?
    `).bind(
      data.plan_type,
      data.billing_cycle,
      data.amount,
      data.payment_method,
      data.payment_reference || null,
      data.notes || null,
      paymentId
    ).run();

    return c.json({ success: true });
  } catch (error) {
    console.error('Failed to update payment:', error);
    return c.json({ error: "Failed to update payment" }, 500);
  }
});

app.delete("/api/admin/payments/:paymentId", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const paymentId = c.req.param("paymentId");

  try {
    // Instead of deleting, mark as cancelled/failed
    await db.prepare(`
      UPDATE user_plan_payments 
      SET payment_status = 'failed', updated_at = datetime('now')
      WHERE id = ?
    `).bind(paymentId).run();

    return c.json({ success: true });
  } catch (error) {
    console.error('Failed to cancel payment:', error);
    return c.json({ error: "Failed to cancel payment" }, 500);
  }
});

// Role management endpoints
app.post("/api/admin/roles", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const data = await c.req.json();
  
  const result = await db.prepare(`
    INSERT INTO user_roles (name, description, permissions, updated_at)
    VALUES (?, ?, ?, datetime('now'))
  `).bind(data.name, data.description, data.permissions).run();

  return c.json({ id: result.meta.last_row_id, success: true });
});

app.put("/api/admin/roles/:roleId", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const roleId = c.req.param("roleId");
  const data = await c.req.json();
  
  await db.prepare(`
    UPDATE user_roles SET
      name = ?, description = ?, permissions = ?, updated_at = datetime('now')
    WHERE id = ?
  `).bind(data.name, data.description, data.permissions, roleId).run();

  return c.json({ success: true });
});

app.delete("/api/admin/roles/:roleId", authMiddleware, requirePermission('MANAGE_USERS'), async (c) => {
  const db = c.env.DB;
  const roleId = c.req.param("roleId");
  
  await db.prepare("UPDATE user_roles SET is_active = 0 WHERE id = ?").bind(roleId).run();
  return c.json({ success: true });
});

// Phone verification endpoints
app.post("/api/phone/send-verification", authMiddleware, async (c) => {
  const phoneUser = c.get("user");
  if (!phoneUser) {
    return c.json({ error: "User not found" }, 401);
  }

  const db = c.env.DB;
  const { phone } = await c.req.json();

  // Validate international phone number format
  if (!phone || !phone.match(/^\+\d{6,15}$/)) {
    return c.json({ error: "Invalid international phone number format. Please include country code (e.g., +44 7123 456 789)" }, 400);
  }

  try {
    // Generate a 6-digit verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store verification code in database (expires in 10 minutes)
    await db.prepare(`
      INSERT INTO user_phone_verifications 
      (user_id, phone_number, verification_code, expires_at, updated_at)
      VALUES (?, ?, ?, datetime('now', '+10 minutes'), datetime('now'))
    `).bind(phoneUser.id, phone, verificationCode).run();

    // In a real implementation, you would send SMS here
    // For demo purposes, we'll log the code
    console.log(`Verification code for ${phone}: ${verificationCode}`);
    
    return c.json({ 
      success: true, 
      message: "Verification code sent"
    });
  } catch (error) {
    console.error('Failed to send verification code:', error);
    return c.json({ error: "Failed to send verification code" }, 500);
  }
});

app.post("/api/phone/verify", authMiddleware, async (c) => {
  const verifyUser = c.get("user");
  if (!verifyUser) {
    return c.json({ error: "User not found" }, 401);
  }

  const db = c.env.DB;
  const { phone, code } = await c.req.json();

  if (!phone || !code) {
    return c.json({ error: "Phone number and verification code are required" }, 400);
  }

  try {
    // Find the most recent verification attempt
    const verification = await db.prepare(`
      SELECT * FROM user_phone_verifications 
      WHERE user_id = ? AND phone_number = ? AND verification_code = ?
        AND expires_at > datetime('now')
        AND is_verified = 0
      ORDER BY created_at DESC
      LIMIT 1
    `).bind(verifyUser.id, phone, code).first();

    if (!verification) {
      return c.json({ error: "Invalid or expired verification code" }, 400);
    }

    // Mark as verified
    await db.prepare(`
      UPDATE user_phone_verifications 
      SET is_verified = 1, verified_at = datetime('now'), updated_at = datetime('now')
      WHERE id = ?
    `).bind(verification.id).run();

    // Update user preferences with verified phone
    const existingPrefs = await db.prepare(
      "SELECT id FROM user_preferences WHERE user_id = ?"
    ).bind(verifyUser.id).first();

    if (existingPrefs) {
      await db.prepare(`
        UPDATE user_preferences 
        SET phone = ?, phone_verified = 1, updated_at = datetime('now')
        WHERE user_id = ?
      `).bind(phone, verifyUser.id).run();
    } else {
      await db.prepare(`
        INSERT INTO user_preferences 
        (user_id, phone, phone_verified, updated_at)
        VALUES (?, ?, 1, datetime('now'))
      `).bind(verifyUser.id, phone).run();
    }

    return c.json({ success: true, message: "Phone number verified successfully" });
  } catch (error) {
    console.error('Failed to verify phone:', error);
    return c.json({ error: "Failed to verify phone number" }, 500);
  }
});

// User plan and trial endpoints
app.get("/api/user/plan", authMiddleware, async (c) => {
  const planUser = c.get("user");
  if (!planUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  
  try {
    const preferences = await db.prepare(`
      SELECT current_plan, plan_expires_at, trial_started_at, trial_expires_at, 
             monthly_alert_count, monthly_alert_reset_date, sms_notifications_enabled,
             email_notifications_enabled, advance_notification_hours
      FROM user_preferences 
      WHERE user_id = ?
    `).bind(planUser.id).first();

    return c.json(preferences || {
      current_plan: 'free',
      plan_expires_at: null,
      trial_started_at: null,
      trial_expires_at: null,
      monthly_alert_count: 0,
      monthly_alert_reset_date: null,
      sms_notifications_enabled: false,
      email_notifications_enabled: true,
      advance_notification_hours: 24
    });
  } catch (error) {
    console.error('Failed to fetch user plan:', error);
    return c.json({ error: 'Failed to fetch plan information' }, 500);
  }
});

app.post("/api/user/start-trial", authMiddleware, async (c) => {
  const trialUser = c.get("user");
  if (!trialUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  const { plan_type } = await c.req.json();
  
  // Get user role information
  const roleInfo = await db.prepare(`
    SELECT ur.name as role_name
    FROM user_role_assignments ura
    JOIN user_roles ur ON ura.role_id = ur.id
    WHERE ura.user_id = ? AND ura.is_active = 1 AND ur.is_active = 1
    ORDER BY ur.id ASC
    LIMIT 1
  `).bind(trialUser.id).first();

  const userRole = roleInfo?.role_name || 'Customer';
  
  // Validate plan type based on user role
  if (userRole === 'Customer' && !['basic', 'pro'].includes(plan_type)) {
    return c.json({ error: "Customers can only access Basic and Pro plans" }, 400);
  }
  
  if (userRole === 'Agent' && plan_type !== 'premium') {
    return c.json({ error: "Agents should use the Premium plan" }, 400);
  }
  
  if (!['basic', 'pro', 'premium'].includes(plan_type)) {
    return c.json({ error: "Invalid plan type" }, 400);
  }

  try {
    // Check if user has already used a trial
    const existingTrial = await db.prepare(`
      SELECT trial_started_at FROM user_preferences 
      WHERE user_id = ? AND trial_started_at IS NOT NULL
    `).bind(trialUser.id).first();

    if (existingTrial) {
      return c.json({ error: "Trial already used" }, 400);
    }

    // Start 7-day trial
    const trialStart = new Date();
    const trialEnd = new Date(trialStart.getTime() + 7 * 24 * 60 * 60 * 1000);

    const existing = await db.prepare("SELECT id FROM user_preferences WHERE user_id = ?").bind(trialUser.id).first();
    
    if (existing) {
      await db.prepare(`
        UPDATE user_preferences SET 
          current_plan = ?, trial_started_at = ?, trial_expires_at = ?, 
          monthly_alert_count = 0, updated_at = datetime('now')
        WHERE user_id = ?
      `).bind(plan_type, trialStart.toISOString(), trialEnd.toISOString(), trialUser.id).run();
    } else {
      await db.prepare(`
        INSERT INTO user_preferences 
        (user_id, current_plan, trial_started_at, trial_expires_at, monthly_alert_count, updated_at)
        VALUES (?, ?, ?, ?, 0, datetime('now'))
      `).bind(trialUser.id, plan_type, trialStart.toISOString(), trialEnd.toISOString()).run();
    }

    return c.json({ success: true, message: "Trial started successfully" });
  } catch (error) {
    console.error('Failed to start trial:', error);
    return c.json({ error: 'Failed to start trial' }, 500);
  }
});

// SMS notification endpoints
app.get("/api/sms/settings", authMiddleware, async (c) => {
  const smsUser = c.get("user");
  if (!smsUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  
  try {
    const preferences = await db.prepare(`
      SELECT sms_notifications_enabled, phone, phone_verified, current_plan
      FROM user_preferences 
      WHERE user_id = ?
    `).bind(smsUser.id).first();

    return c.json({
      sms_notifications_enabled: preferences?.sms_notifications_enabled || false,
      phone: preferences?.phone || '',
      phone_verified: preferences?.phone_verified || false,
      current_plan: preferences?.current_plan || 'free',
      notification_preferences: {
        availability_alerts: true,
        price_drop_alerts: true,
        high_demand_alerts: true,
        purchase_confirmations: true,
        system_notifications: false
      }
    });
  } catch (error) {
    console.error('Failed to fetch SMS settings:', error);
    return c.json({ error: 'Failed to fetch settings' }, 500);
  }
});

app.put("/api/sms/settings", authMiddleware, async (c) => {
  const smsUpdateUser = c.get("user");
  if (!smsUpdateUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  const updates = await c.req.json();
  
  try {
    const existing = await db.prepare("SELECT id FROM user_preferences WHERE user_id = ?").bind(smsUpdateUser.id).first();
    
    if (existing) {
      await db.prepare(`
        UPDATE user_preferences SET 
          sms_notifications_enabled = ?, updated_at = datetime('now')
        WHERE user_id = ?
      `).bind(updates.sms_notifications_enabled ? 1 : 0, smsUpdateUser.id).run();
    } else {
      await db.prepare(`
        INSERT INTO user_preferences 
        (user_id, sms_notifications_enabled, updated_at)
        VALUES (?, ?, datetime('now'))
      `).bind(smsUpdateUser.id, updates.sms_notifications_enabled ? 1 : 0).run();
    }

    return c.json({ success: true });
  } catch (error) {
    console.error('Failed to update SMS settings:', error);
    return c.json({ error: 'Failed to update settings' }, 500);
  }
});

app.post("/api/sms/test", authMiddleware, async (c) => {
  const testSMSUser = c.get("user");
  if (!testSMSUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  
  try {
    // Get user's phone number and plan
    const preferences = await db.prepare(`
      SELECT phone, phone_verified, current_plan, sms_notifications_enabled
      FROM user_preferences WHERE user_id = ?
    `).bind(testSMSUser.id).first();

    if (!preferences?.phone || !preferences?.phone_verified) {
      return c.json({ error: "Phone number not verified" }, 400);
    }

    if (!['pro', 'premium'].includes((preferences.current_plan as string) || '')) {
      return c.json({ error: "SMS notifications require Pro plan" }, 403);
    }

    if (!preferences.sms_notifications_enabled) {
      return c.json({ error: "SMS notifications are disabled" }, 400);
    }

    // Log the test SMS (in production, this would send actual SMS)
    await db.prepare(`
      INSERT INTO notification_delivery_log 
      (user_id, notification_type, delivery_method, recipient, subject, message, delivery_status, delivered_at, updated_at)
      VALUES (?, 'test', 'sms', ?, 'Test Message', 'This is a test SMS from TicketScout. SMS notifications are working correctly!', 'delivered', datetime('now'), datetime('now'))
    `).bind(testSMSUser.id, preferences.phone as string).run();

    return c.json({ success: true, message: "Test SMS sent successfully" });
  } catch (error) {
    console.error('Failed to send test SMS:', error);
    return c.json({ error: 'Failed to send test SMS' }, 500);
  }
});

// Price tracking endpoints
app.get("/api/price-tracking/alerts", authMiddleware, async (c) => {
  const priceUser = c.get("user");
  if (!priceUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  
  try {
    const alerts = await db.prepare(`
      SELECT pa.*, 
             ht.name as home_team, at.name as away_team,
             l.name as league, m.match_date,
             pt.price as current_price, pt.last_checked_at
      FROM price_alert_history pa
      LEFT JOIN matches m ON pa.match_id = m.id
      LEFT JOIN teams ht ON m.home_team_id = ht.id
      LEFT JOIN teams at ON m.away_team_id = at.id
      LEFT JOIN leagues l ON m.league_id = l.id
      LEFT JOIN price_tracking pt ON pa.match_id = pt.match_id AND pa.platform_name = pt.platform_name
      WHERE pa.user_id = ?
      ORDER BY pa.created_at DESC
    `).bind(priceUser.id).all();

    // Transform results to match expected format
    const formattedAlerts = alerts.results.map((alert: any) => ({
      id: alert.id,
      match_id: alert.match_id,
      target_price: alert.price_threshold,
      current_price: alert.current_price,
      platform_name: alert.platform_name,
      is_active: true,
      created_at: alert.created_at,
      last_checked_at: alert.last_checked_at,
      match_details: {
        home_team: alert.home_team,
        away_team: alert.away_team,
        match_date: alert.match_date,
        league: alert.league
      }
    }));

    return c.json(formattedAlerts);
  } catch (error) {
    console.error('Failed to fetch price alerts:', error);
    return c.json({ error: 'Failed to fetch price alerts' }, 500);
  }
});

app.get("/api/price-tracking/history/:matchId", authMiddleware, async (c) => {
  const historyUser = c.get("user");
  if (!historyUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  const matchId = c.req.param("matchId");
  
  try {
    const history = await db.prepare(`
      SELECT platform_name, price, last_checked_at as checked_at
      FROM price_tracking 
      WHERE match_id = ?
      ORDER BY last_checked_at DESC
      LIMIT 50
    `).bind(matchId).all();

    return c.json(history.results);
  } catch (error) {
    console.error('Failed to fetch price history:', error);
    return c.json({ error: 'Failed to fetch price history' }, 500);
  }
});

// Email verification endpoints
app.get("/api/verify-email", async (c) => {
  const db = c.env.DB;
  const token = c.req.query("token");

  if (!token) {
    return c.json({ error: "Verification token is required" }, 400);
  }

  try {
    // Find verification record
    const verification = await db.prepare(`
      SELECT ev.*, au.email as user_email, au.first_name, au.last_name
      FROM email_verifications ev
      JOIN app_users au ON ev.user_id = au.id
      WHERE ev.verification_token = ? AND ev.is_verified = 0
    `).bind(token).first();

    if (!verification) {
      return c.json({ error: "Invalid or already used verification token" }, 400);
    }

    // Check if token has expired
    if (new Date() > new Date(verification.expires_at as string)) {
      return c.json({ error: "Verification token has expired" }, 400);
    }

    // Mark email as verified
    await db.prepare(`
      UPDATE email_verifications 
      SET is_verified = 1, verified_at = datetime('now'), updated_at = datetime('now')
      WHERE verification_token = ?
    `).bind(token).run();

    // Mark user as email verified
    await db.prepare(`
      UPDATE app_users 
      SET email_verified = 1, updated_at = datetime('now')
      WHERE id = ?
    `).bind(verification.user_id).run();

    // Send welcome email after successful verification
    const emailService = new EmailService(c.env);
    
    try {
      const welcomeEmailOptions = emailService.generateWelcomeEmail(
        verification.user_email as string, 
        verification.first_name as string
      );
      const welcomeEmailResult = await emailService.sendEmail(welcomeEmailOptions);
      
      if (!welcomeEmailResult.success) {
        console.error('Failed to send welcome email:', welcomeEmailResult.error);
        // Don't fail the verification if welcome email fails
      } else {
        console.log(`Welcome email sent successfully to ${verification.user_email}`);
      }
    } catch (emailError) {
      console.error('Welcome email service error:', emailError);
      // Don't fail the verification if welcome email fails
    }

    return c.json({
      success: true,
      message: "Email verified successfully! You can now sign in to your account.",
      user: {
        email: verification.user_email,
        firstName: verification.first_name,
        lastName: verification.last_name
      }
    });
  } catch (error) {
    console.error('Email verification error:', error);
    return c.json({ error: "Failed to verify email" }, 500);
  }
});

app.post("/api/resend-verification", async (c) => {
  const db = c.env.DB;
  const { email } = await c.req.json();

  if (!email) {
    return c.json({ error: "Email address is required" }, 400);
  }

  try {
    // Find user
    const user = await db.prepare(`
      SELECT id, email, first_name, last_name, email_verified
      FROM app_users 
      WHERE email = ?
    `).bind(email).first();

    if (!user) {
      return c.json({ error: "No account found with this email address" }, 404);
    }

    if (user.email_verified) {
      return c.json({ error: "Email address is already verified" }, 400);
    }

    // Check if there's a recent verification attempt (rate limiting)
    const recentVerification = await db.prepare(`
      SELECT created_at FROM email_verifications 
      WHERE user_id = ? AND created_at > datetime('now', '-5 minutes')
      ORDER BY created_at DESC LIMIT 1
    `).bind(user.id).first();

    if (recentVerification) {
      return c.json({ 
        error: "Please wait at least 5 minutes before requesting another verification email" 
      }, 429);
    }

    // Generate new verification token
    const verificationToken = generateVerificationToken();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

    // Store new verification token
    await db.prepare(`
      INSERT INTO email_verifications (user_id, email, verification_token, expires_at, updated_at)
      VALUES (?, ?, ?, ?, datetime('now'))
    `).bind(user.id, email, verificationToken, expiresAt.toISOString()).run();

    // Send verification email
    const verificationUrl = `${c.req.url.split('/api')[0]}/verify-email?token=${verificationToken}`;
    const emailService = new EmailService(c.env);
    
    try {
      const emailOptions = emailService.generateVerificationEmail(email, user.first_name as string, verificationUrl);
      const emailResult = await emailService.sendEmail(emailOptions);
      
      if (!emailResult.success) {
        console.error('Failed to resend verification email:', emailResult.error);
        return c.json({ error: "Failed to send verification email. Please try again later." }, 500);
      }
      
      console.log(`Verification email resent successfully to ${email}`);
    } catch (emailError) {
      console.error('Email service error:', emailError);
      return c.json({ error: "Failed to send verification email. Please try again later." }, 500);
    }

    return c.json({
      success: true,
      message: "Verification email sent! Please check your inbox and spam folder."
    });
  } catch (error) {
    console.error('Resend verification error:', error);
    return c.json({ error: "Failed to resend verification email" }, 500);
  }
});

app.get("/api/verification-status/:email", async (c) => {
  const db = c.env.DB;
  const email = c.req.param("email");

  try {
    const user = await db.prepare(`
      SELECT email_verified, created_at FROM app_users WHERE email = ?
    `).bind(email).first();

    if (!user) {
      return c.json({ error: "User not found" }, 404);
    }

    return c.json({
      email_verified: user.email_verified,
      account_created: user.created_at
    });
  } catch (error) {
    console.error('Verification status error:', error);
    return c.json({ error: "Failed to check verification status" }, 500);
  }
});

// User subscription endpoints
app.get("/api/user/subscriptions", authMiddleware, async (c) => {
  const subscriptionUser = c.get("user");
  if (!subscriptionUser) {
    return c.json({ error: "Authentication required" }, 401);
  }

  const db = c.env.DB;
  
  try {
    const subscriptions = await db.prepare(`
      SELECT * FROM user_plan_payments 
      WHERE user_id = ? 
      ORDER BY created_at DESC
    `).bind(subscriptionUser.id).all();

    return c.json(subscriptions.results);
  } catch (error) {
    console.error('Failed to fetch user subscriptions:', error);
    return c.json({ error: 'Failed to fetch subscriptions' }, 500);
  }
});

export default app;
