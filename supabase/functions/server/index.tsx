import { Hono } from "npm:hono@4";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";
import { getTestPilotInviteEmail } from "./email-templates.tsx";
import { URLS, getSignupUrl, EMAIL_CONFIG } from './config.tsx';
import { 
  jobQuestions, 
  generateJobDescription, 
  estimateBudget 
} from './ai-job-assistant.tsx';
import { detectSecondaryTrades, generateSecondaryJobPrompt } from './cross-trade-detector.tsx';
import { generateChatResponse } from './chat-ai.tsx';

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS
app.use("/*", cors({
  origin: "*",
  allowHeaders: ["Content-Type", "Authorization"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
}));

// Health check
app.get("/make-server-8d200dba/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ==========================================
// AUTHENTICATION
// ==========================================

// Generate 6-digit verification code
function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send verification code to email
app.post("/make-server-8d200dba/auth/send-verification", async (c) => {
  try {
    const { email, name } = await c.req.json();
    if (!email) {
      return c.json({ error: "E-post er påkrevd" }, 400);
    }

    // Generate 6-digit code
    const code = generateVerificationCode();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Store code in KV
    await kv.set(`verification-code:${email.toLowerCase()}`, {
      code,
      expiresAt: expiresAt.toISOString(),
      createdAt: new Date().toISOString(),
    });

    // Send email with verification code
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F8FAFC;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC; padding: 40px 0;">
            <tr>
              <td align="center">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #17384E 0%, #1a4a63 100%); padding: 48px 40px; text-align: center;">
                      <h1 style="margin: 0; color: #FFFFFF; font-size: 32px; font-weight: 700; letter-spacing: -0.5px;">Håndtverkeren</h1>
                      <p style="margin: 12px 0 0 0; color: #E5E7EB; font-size: 16px;">Bekreft din konto</p>
                    </td>
                  </tr>

                  <!-- Body -->
                  <tr>
                    <td style="padding: 48px 40px;">
                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Hei ${name || 'der'},
                      </p>
                      <p style="margin: 0 0 32px 0; color: #6B7280; font-size: 15px; line-height: 1.6;">
                        Takk for at du registrerer deg på Håndtverkeren! For å bekrefte din e-postadresse, vennligst bruk denne verifiseringskoden:
                      </p>

                      <!-- Verification Code -->
                      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 32px 0;">
                        <tr>
                          <td align="center" style="background-color: #F3F4F6; border-radius: 12px; padding: 32px;">
                            <div style="font-size: 48px; font-weight: 700; color: #17384E; letter-spacing: 8px; font-family: 'Courier New', monospace;">
                              ${code}
                            </div>
                            <p style="margin: 16px 0 0 0; color: #6B7280; font-size: 14px;">
                              Koden er gyldig i 10 minutter
                            </p>
                          </td>
                        </tr>
                      </table>

                      <p style="margin: 32px 0 0 0; color: #6B7280; font-size: 14px; line-height: 1.6;">
                        Hvis du ikke ba om denne koden, kan du ignorere denne e-posten.
                      </p>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #F9FAFB; padding: 32px 40px; text-align: center; border-top: 1px solid #E5E7EB;">
                      <p style="margin: 0; color: #9CA3AF; font-size: 13px;">
                        © ${new Date().getFullYear()} Håndtverkeren. Alle rettigheter reservert.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    const result = await sendEmail(
      email,
      "Bekreft din konto - Håndtverkeren",
      emailHtml
    );

    if (!result.success) {
      console.error("Failed to send verification email:", result.error);
      
      // Return more specific error message
      let userMessage = "Kunne ikke sende verifikasjonskode. ";
      if (result.error?.includes("API key is invalid")) {
        userMessage += "E-posttjenesten er ikke konfigurert riktig. Kontakt support.";
      } else if (result.error?.includes("Domain not verified")) {
        userMessage += "E-postdomenet er ikke verifisert. Kontakt support.";
      } else if (result.error?.includes("not configured")) {
        userMessage += "E-posttjenesten er ikke aktivert. Kontakt support.";
      } else {
        userMessage += "Vennligst prøv igjen eller kontakt support.";
      }
      
      return c.json({ 
        error: userMessage,
        details: result.error // For debugging
      }, 500);
    }

    console.log(`✅ Verification code sent to ${email}: ${code}`);
    return c.json({ success: true, message: "Verifikasjonskode sendt til e-post" });
  } catch (error) {
    console.error("Error sending verification code:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Helper: Validate certifications based on category
function validateCertifications(category: string, certifications: any[]): { valid: boolean; missing: string[]; status: string } {
  const getRequiredTypes = (cat: string): string[] => {
    const base = ["insurance", "org_number"];
    
    switch (cat) {
      case "elektro":
        return [...base, "dsb_registration", "electrician_certificate"];
      case "ror":
        return [...base, "plumber_approval", "plumber_certificate"];
      case "tre":
        return [...base]; // Fagbrev optional for tømrer
      case "tak":
        return [...base, "fall_protection"]; // HMS-kort obligatorisk
      case "maling":
        return [...base]; // Fagbrev optional
      default:
        return base;
    }
  };
  
  const typeNames: Record<string, string> = {
    insurance: "Ansvarsforsikring",
    org_number: "Organisasjonsnummer",
    dsb_registration: "DSB Elvirksomhetsregistrering",
    electrician_certificate: "Fagbrev elektriker",
    plumber_approval: "Kommunal godkjenning rørlegger",
    plumber_certificate: "Fagbrev rørlegger",
    fall_protection: "HMS-kort / Fallsikring",
  };

  const requiredTypes = getRequiredTypes(category);
  const uploadedTypes = certifications
    .filter(cert => cert.status === "uploaded" || cert.status === "verified")
    .map(cert => cert.type);

  const missingTypes = requiredTypes.filter(type => !uploadedTypes.includes(type));
  const missingNames = missingTypes.map(type => typeNames[type] || type);
  
  // Auto-approve if all required certifications are uploaded
  if (missingTypes.length === 0) {
    return { valid: true, missing: [], status: "approved" };
  }
  
  // Auto-reject if critical certifications are missing
  return { valid: false, missing: missingNames, status: "rejected" };
}

app.post("/make-server-8d200dba/auth/signup", async (c) => {
  try {
    const { email, password, name, role, company, category, certifications, orgNumber, phone, verificationCode } = await c.req.json();
    if (!email || !password || !name || !role) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Verify the verification code
    if (!verificationCode) {
      return c.json({ error: "Verifikasjonskode er påkrevd" }, 400);
    }

    const storedData = await kv.get(`verification-code:${email.toLowerCase()}`);
    
    if (!storedData) {
      return c.json({ error: "Ingen verifikasjonskode funnet. Vennligst send koden på nytt." }, 400);
    }

    // Check if code is expired
    if (new Date(storedData.expiresAt) < new Date()) {
      await kv.del(`verification-code:${email.toLowerCase()}`);
      return c.json({ error: "Verifikasjonskoden har utløpt. Vennligst send en ny kode." }, 400);
    }

    // Check if code matches
    if (storedData.code !== verificationCode) {
      return c.json({ error: "Ugyldig verifikasjonskode. Vennligst prøv igjen." }, 400);
    }

    // Code is valid, delete it
    await kv.del(`verification-code:${email.toLowerCase()}`);

    // FOR PILOT PROGRAM: Store registration request for manual approval instead of auto-creating user
    if (role === "supplier" || role === "leverandor") {
      const requestId = `supplier-registration-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      const registrationRequest = {
        id: requestId,
        email,
        password, // Will be used when admin approves
        name,
        company: company || name,
        phone: phone || "",
        orgNumber: orgNumber || "",
        category: category || "",
        certifications: certifications || [],
        status: "pending",
        submittedAt: new Date().toISOString(),
      };

      // Store the registration request
      await kv.set(`pending-supplier:${email.toLowerCase()}`, registrationRequest);

      // Send email notification to customer service
      // NOTE: Using Resend free account - can only send to kundeservice@handtverkeren.no
      // When domain is verified, you can send to any email address
      const customerServiceEmail = "kundeservice@handtverkeren.no";
      const signupNotificationHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F8FAFC;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC; padding: 40px 0;">
              <tr>
                <td align="center">
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                    
                    <!-- Header -->
                    <tr>
                      <td style="background: linear-gradient(135deg, #17384E 0%, #E07B3E 100%); padding: 48px 40px; text-align: center;">
                        <h1 style="margin: 0; color: #FFFFFF; font-size: 32px; font-weight: 700; letter-spacing: -0.5px;">🎉 Ny testpilot-registrering!</h1>
                        <p style="margin: 12px 0 0 0; color: #E5E7EB; font-size: 16px;">En leverandør ønsker å bli med som testpilot</p>
                      </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                      <td style="padding: 48px 40px;">
                        <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                          En ny leverandør har sendt inn registreringsforespørsel for testpilot-programmet:
                        </p>
                        
                        <!-- User Details -->
                        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 24px 0; background-color: #F9FAFB; border-radius: 8px; padding: 24px;">
                          <tr>
                            <td>
                              <p style="margin: 0 0 12px 0; color: #6B7280; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">
                                Leverandørdetaljer
                              </p>
                              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                <tr>
                                  <td style="padding: 8px 0;">
                                    <span style="color: #6B7280; font-size: 14px;">Kontaktperson:</span>
                                  </td>
                                  <td style="padding: 8px 0; text-align: right;">
                                    <span style="color: #111827; font-size: 14px; font-weight: 600;">${name}</span>
                                  </td>
                                </tr>
                                <tr>
                                  <td style="padding: 8px 0;">
                                    <span style="color: #6B7280; font-size: 14px;">Bedrift:</span>
                                  </td>
                                  <td style="padding: 8px 0; text-align: right;">
                                    <span style="color: #111827; font-size: 14px; font-weight: 600;">${company || name}</span>
                                  </td>
                                </tr>
                                <tr>
                                  <td style="padding: 8px 0;">
                                    <span style="color: #6B7280; font-size: 14px;">E-post:</span>
                                  </td>
                                  <td style="padding: 8px 0; text-align: right;">
                                    <span style="color: #111827; font-size: 14px; font-weight: 600;">${email}</span>
                                  </td>
                                </tr>
                                ${phone ? `
                                <tr>
                                  <td style="padding: 8px 0;">
                                    <span style="color: #6B7280; font-size: 14px;">Telefon:</span>
                                  </td>
                                  <td style="padding: 8px 0; text-align: right;">
                                    <span style="color: #111827; font-size: 14px; font-weight: 600;">${phone}</span>
                                  </td>
                                </tr>
                                ` : ''}
                                ${orgNumber ? `
                                <tr>
                                  <td style="padding: 8px 0;">
                                    <span style="color: #6B7280; font-size: 14px;">Org.nr:</span>
                                  </td>
                                  <td style="padding: 8px 0; text-align: right;">
                                    <span style="color: #111827; font-size: 14px; font-weight: 600;">${orgNumber}</span>
                                  </td>
                                </tr>
                                ` : ''}
                                ${category ? `
                                <tr>
                                  <td style="padding: 8px 0;">
                                    <span style="color: #6B7280; font-size: 14px;">Kategori:</span>
                                  </td>
                                  <td style="padding: 8px 0; text-align: right;">
                                    <span style="color: #111827; font-size: 14px; font-weight: 600;">${category === 'elektro' ? 'Elektriker' : category === 'ror' ? 'Rørlegger' : category === 'tre' ? 'Tømrer' : category === 'tak' ? 'Taktekkere' : category === 'maling' ? 'Maler' : category}</span>
                                  </td>
                                </tr>
                                ` : ''}
                                <tr>
                                  <td style="padding: 8px 0;">
                                    <span style="color: #6B7280; font-size: 14px;">Registreringsdato:</span>
                                  </td>
                                  <td style="padding: 8px 0; text-align: right;">
                                    <span style="color: #111827; font-size: 14px; font-weight: 600;">${new Date().toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>

                        <!-- Manual Review Notice -->
                        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 24px 0; background-color: #DBEAFE; border-radius: 8px; padding: 16px; border-left: 4px solid #3B82F6;">
                          <tr>
                            <td>
                              <p style="margin: 0; color: #1E3A8A; font-size: 14px; font-weight: 600;">
                                📋 Manuell godkjenning påkrevd
                              </p>
                              <p style="margin: 8px 0 0 0; color: #1E40AF; font-size: 13px;">
                                Dette er en testpilot-registrering som krever manuell gjennomgang og godkjenning. Leverandøren venter på at du oppretter bruker og sender innloggingsinformasjon.
                              </p>
                            </td>
                          </tr>
                        </table>

                        <p style="margin: 32px 0 0 0; color: #6B7280; font-size: 14px; line-height: 1.6;">
                          <strong>Neste steg:</strong><br>
                          1. Gjennomgå leverandørens informasjon<br>
                          2. Opprett brukerkonto manuelt<br>
                          3. Send e-post med innloggingsinformasjon og introduksjon til plattformen
                        </p>
                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="background-color: #F9FAFB; padding: 32px 40px; text-align: center; border-top: 1px solid #E5E7EB;">
                        <p style="margin: 0; color: #9CA3AF; font-size: 13px;">
                          © ${new Date().getFullYear()} Håndtverkeren. Alle rettigheter reservert.
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `;

      // Send notification email to customer service
      try {
        await sendEmail(
          customerServiceEmail,
          `🎉 Ny testpilot-registrering: ${company || name}`,
          signupNotificationHtml
        );
        console.log(`✅ Customer service notification sent for pending supplier: ${email}`);
      } catch (error) {
        console.error("Failed to send customer service notification:", error);
        // Don't fail the signup if email fails
      }

      return c.json({
        success: true,
        message: "Registreringsforespørsel mottatt! Vi gjennomgår søknaden din og sender deg innloggingsinformasjon per e-post innen 1-2 virkedager.",
        status: "pending",
      });
    }
    
    // Admin profile (superuser) - still auto-create for admin
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );

    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email, password,
      user_metadata: { name, role, company: company || null },
      email_confirm: true,
    });

    if (authError) {
      return c.json({ error: authError.message }, 400);
    }

    const userId = authData.user.id;

    if (role === "admin") {
      const profile = {
        id: userId,
        name,
        email,
        role: "admin",
        permissions: ["all"], // Full access
        createdAt: new Date().toISOString(),
      };

      await kv.set(`admin-profile:${userId}`, profile);
      
      return c.json({
        user: authData.user,
        message: "Admin-konto opprettet!",
        profile,
      });
    }
    
    // Customer profile
    const profile = {
      id: userId, name, email, memberSince: new Date().getFullYear().toString(),
      emailVerified: true, totalRequests: 0, activeRequests: 0, completedRequests: 0,
      createdAt: new Date().toISOString(),
    };

    await kv.set(`customer-profile:${userId}`, profile);
    return c.json({ user: authData.user, message: "User created successfully" });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.post("/make-server-8d200dba/auth/signin", async (c) => {
  try {
    const { email, password } = await c.req.json();
    if (!email || !password) {
      return c.json({ error: "Missing email or password" }, 400);
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return c.json({ error: error.message }, 401);
    }

    return c.json({ session: data.session, user: data.user });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// JOBS
// ==========================================

app.post("/make-server-8d200dba/jobs", async (c) => {
  try {
    const job = await c.req.json();
    const jobId = `job-${Date.now()}-${Math.random().toString(36).substring(7)}`;
    const newJob = { ...job, id: jobId, createdAt: new Date().toISOString(), status: "open" };
    await kv.set(`job:${jobId}`, newJob);
    return c.json({ job: newJob });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-8d200dba/jobs", async (c) => {
  try {
    const jobs = await kv.getByPrefix("job:");
    return c.json({ jobs });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-8d200dba/jobs/:id", async (c) => {
  try {
    const job = await kv.get(`job:${c.req.param("id")}`);
    if (!job) return c.json({ error: "Job not found" }, 404);
    return c.json({ job });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// Alias for /requests (legacy support)
app.post("/make-server-8d200dba/requests", async (c) => {
  try {
    const job = await c.req.json();
    const jobId = `job-${Date.now()}-${Math.random().toString(36).substring(7)}`;
    const newJob = { ...job, id: jobId, createdAt: new Date().toISOString(), status: "open" };
    await kv.set(`job:${jobId}`, newJob);
    
    console.log(`✅ Created new job: ${jobId}`, {
      category: newJob.category,
      title: newJob.title,
      customerId: newJob.customerId,
      status: newJob.status
    });
    
    return c.json({ request: newJob });
  } catch (error) {
    console.error("❌ Error creating job request:", error);
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-8d200dba/requests", async (c) => {
  try {
    const jobs = await kv.getByPrefix("job:");
    
    // Filter by customerId if provided
    const customerId = c.req.query("customerId");
    if (customerId) {
      const filtered = jobs.filter((job: any) => job.customerId === customerId);
      console.log(`📋 Fetched ${filtered.length} jobs for customer ${customerId}`);
      return c.json({ requests: filtered });
    }
    
    console.log(`📋 Fetched all ${jobs.length} jobs from database`);
    return c.json({ requests: jobs });
  } catch (error) {
    console.error("❌ Error fetching job requests:", error);
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-8d200dba/requests/:id", async (c) => {
  try {
    const job = await kv.get(`job:${c.req.param("id")}`);
    if (!job) return c.json({ error: "Request not found" }, 404);
    return c.json({ request: job });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// OFFERS
// ==========================================

app.post("/make-server-8d200dba/offers", async (c) => {
  try {
    const body = await c.req.json();
    const { jobId, supplierId, price, description, duration, customerEmail, customerName, supplierName } = body;
    if (!jobId || !supplierId || !price) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const offerId = `offer-${Date.now()}-${Math.random().toString(36).substring(7)}`;
    const newOffer = {
      id: offerId, jobId, supplierId, price,
      description: description || "", duration: duration || "",
      materials: body.materials || [], status: "pending",
      createdAt: new Date().toISOString(),
    };
    await kv.set(`offer:${offerId}`, newOffer);

    // Create notification
    if (body.customerId) {
      const notificationId = `notification-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      await kv.set(`notification:customer:${body.customerId}:${notificationId}`, {
        id: notificationId, userId: body.customerId, type: "offer_received",
        title: "Nytt tilbud mottatt",
        message: `${supplierName || "En håndverker"} har sendt deg et tilbud på ${price} kr`,
        read: false, createdAt: new Date().toISOString(), relatedId: offerId,
      });
      
      // Send email notification if customer email is provided
      if (customerEmail) {
        const emailHtml = `
          <!DOCTYPE html>
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: #17384E; color: white; padding: 20px; text-align: center; }
                .content { background-color: #f8f9fa; padding: 30px; }
                .button { display: inline-block; background-color: #E07B3E; color: white; padding: 12px 24px; 
                          text-decoration: none; border-radius: 5px; margin-top: 20px; }
                .footer { text-align: center; padding: 20px; color: #6B7280; font-size: 12px; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>🎉 Nytt tilbud mottatt!</h1>
                </div>
                <div class="content">
                  <p>Hei ${customerName || 'der'},</p>
                  <p><strong>${supplierName || 'En håndverker'}</strong> har sendt deg et tilbud:</p>
                  <ul>
                    <li><strong>Pris:</strong> ${price.toLocaleString('nb-NO')} kr</li>
                    ${duration ? `<li><strong>Varighet:</strong> ${duration}</li>` : ''}
                    ${description ? `<li><strong>Beskrivelse:</strong> ${description}</li>` : ''}
                  </ul>
                  <p>Logg inn for å se hele tilbudet og godta eller avslå det.</p>
                  <a href="https://handverkeren.no/kundedashboard" class="button">Se tilbud</a>
                </div>
                <div class="footer">
                  <p>© 2026 Håndverkeren - Din pålitelige håndverkerplattform</p>
                </div>
              </div>
            </body>
          </html>
        `;
        
        await sendEmail(
          customerEmail,
          `Nytt tilbud fra ${supplierName || 'en håndverker'}`,
          emailHtml
        );
      }
    }

    return c.json({ offer: newOffer, success: true });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-8d200dba/jobs/:jobId/offers", async (c) => {
  try {
    const allOffers = await kv.getByPrefix("offer:");
    const jobOffers = allOffers.filter((o: any) => o.jobId === c.req.param("jobId"));
    return c.json({ offers: jobOffers });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// Accept or reject an offer
app.put("/make-server-8d200dba/offers/:offerId/status", async (c) => {
  try {
    const { status, customerId } = await c.req.json();
    
    if (!status || !["accepted", "rejected"].includes(status)) {
      return c.json({ error: "Invalid status. Must be 'accepted' or 'rejected'" }, 400);
    }

    const offer = await kv.get(`offer:${c.req.param("offerId")}`);
    if (!offer) {
      return c.json({ error: "Offer not found" }, 404);
    }

    // Update offer status
    offer.status = status;
    offer.updatedAt = new Date().toISOString();
    await kv.set(`offer:${c.req.param("offerId")}`, offer);

    // If accepted, update job status and notify supplier
    if (status === "accepted") {
      const job = await kv.get(`job:${offer.jobId}`);
      if (job) {
        job.status = "accepted";
        job.acceptedOfferId = offer.id;
        await kv.set(`job:${offer.jobId}`, job);
      }

      // Notify supplier
      const notificationId = `notification-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      await kv.set(`notification:${offer.supplierId}:${notificationId}`, {
        id: notificationId,
        userId: offer.supplierId,
        type: "offer_accepted",
        title: "Tilbud akseptert! 🎉",
        message: "Kunden har akseptert ditt tilbud",
        read: false,
        createdAt: new Date().toISOString(),
        relatedId: offer.id,
      });
    }

    return c.json({ offer, success: true });
  } catch (error) {
    console.error("Error updating offer status:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Mark job as completed
app.put("/make-server-8d200dba/jobs/:jobId/complete", async (c) => {
  try {
    const { customerId } = await c.req.json();
    
    const job = await kv.get(`job:${c.req.param("jobId")}`);
    if (!job) {
      return c.json({ error: "Job not found" }, 404);
    }

    // Only customer who created the job can mark it as completed
    if (job.customerId !== customerId) {
      return c.json({ error: "Unauthorized" }, 403);
    }

    // Update job status
    job.status = "completed";
    job.completedAt = new Date().toISOString();
    await kv.set(`job:${c.req.param("jobId")}`, job);

    // Get accepted offer to find supplier
    if (job.acceptedOfferId) {
      const offer = await kv.get(`offer:${job.acceptedOfferId}`);
      if (offer) {
        // Notify supplier
        const notificationId = `notification-${Date.now()}-${Math.random().toString(36).substring(7)}`;
        await kv.set(`notification:${offer.supplierId}:${notificationId}`, {
          id: notificationId,
          userId: offer.supplierId,
          type: "job_completed",
          title: "Jobb fullført ✅",
          message: "Kunden har markert jobben som fullført",
          read: false,
          createdAt: new Date().toISOString(),
          relatedId: job.id,
        });

        // Update supplier stats
        const supplier = await kv.get(`supplier-profile:${offer.supplierId}`);
        if (supplier) {
          supplier.completedJobs = (supplier.completedJobs || 0) + 1;
          await kv.set(`supplier-profile:${offer.supplierId}`, supplier);
        }
      }
    }

    return c.json({ job, success: true });
  } catch (error) {
    console.error("Error completing job:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// NOTIFICATIONS
// ==========================================

app.get("/make-server-8d200dba/notifications/:userId", async (c) => {
  try {
    const notifications = await kv.getByPrefix(`notification:customer:${c.req.param("userId")}:`);
    notifications.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return c.json({ notifications });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.put("/make-server-8d200dba/notifications/:notificationId/read", async (c) => {
  try {
    const { userId } = await c.req.json();
    const key = `notification:customer:${userId}:${c.req.param("notificationId")}`;
    const notification = await kv.get(key);
    if (!notification) return c.json({ error: "Not found" }, 404);
    const updated = { ...notification, read: true };
    await kv.set(key, updated);
    return c.json({ notification: updated });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// PROFILES
// ==========================================

app.get("/make-server-8d200dba/suppliers/:id", async (c) => {
  try {
    const supplier = await kv.get(`supplier-profile:${c.req.param("id")}`);
    if (!supplier) return c.json({ error: "Not found" }, 404);
    return c.json({ supplier });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-8d200dba/customers/:id", async (c) => {
  try {
    const customer = await kv.get(`customer-profile:${c.req.param("id")}`);
    if (!customer) return c.json({ error: "Not found" }, 404);
    return c.json({ customer });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-8d200dba/admins/:id", async (c) => {
  try {
    const admin = await kv.get(`admin-profile:${c.req.param("id")}`);
    if (!admin) return c.json({ error: "Not found" }, 404);
    return c.json({ admin });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.put("/make-server-8d200dba/suppliers/:id", async (c) => {
  try {
    const updates = await c.req.json();
    const existing = await kv.get(`supplier-profile:${c.req.param("id")}`);
    if (!existing) return c.json({ error: "Not found" }, 404);
    const updated = { ...existing, ...updates, id: c.req.param("id") };
    await kv.set(`supplier-profile:${c.req.param("id")}`, updated);
    return c.json({ supplier: updated });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// REVIEWS
// ==========================================

app.post("/make-server-8d200dba/reviews", async (c) => {
  try {
    const { supplierId, customerId, rating, comment, jobId } = await c.req.json();
    if (!supplierId || !customerId || !rating) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const reviewId = `review:${Date.now()}-${Math.random().toString(36).substring(7)}`;
    const review = {
      id: reviewId, supplierId, customerId, rating,
      comment: comment || "", jobId: jobId || null,
      createdAt: new Date().toISOString(),
    };
    await kv.set(reviewId, review);

    // Update supplier rating
    const allReviews = await kv.getByPrefix("review:");
    const supplierReviews = allReviews.filter((r: any) => r.supplierId === supplierId);
    const avgRating = supplierReviews.reduce((sum: number, r: any) => sum + r.rating, 0) / supplierReviews.length;
    const supplier = await kv.get(`supplier-profile:${supplierId}`);
    if (supplier) {
      supplier.rating = avgRating;
      supplier.reviewCount = supplierReviews.length;
      await kv.set(`supplier-profile:${supplierId}`, supplier);
    }

    return c.json({ review });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

app.get("/make-server-8d200dba/reviews", async (c) => {
  try {
    const supplierId = c.req.query("supplierId");
    if (!supplierId) return c.json({ error: "supplierId required" }, 400);
    const allReviews = await kv.getByPrefix("review:");
    const supplierReviews = allReviews.filter((r: any) => r.supplierId === supplierId);
    supplierReviews.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return c.json({ reviews: supplierReviews });
  } catch (error) {
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// MESSAGES
// ==========================================

// Send a message
app.post("/make-server-8d200dba/messages", async (c) => {
  try {
    const { requestId, senderId, receiverId, content, senderRole } = await c.req.json();
    
    if (!requestId || !senderId || !receiverId || !content) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const message = {
      id: messageId,
      requestId,
      senderId,
      receiverId,
      content,
      senderRole,
      createdAt: new Date().toISOString(),
      read: false,
    };

    await kv.set(`message:${requestId}:${messageId}`, message);

    // Create notification for receiver
    const notificationId = `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const senderProfile = senderRole === "supplier" 
      ? await kv.get(`supplier-profile:${senderId}`)
      : await kv.get(`customer-profile:${senderId}`);
    
    const senderName = senderProfile?.name || senderProfile?.company || "En bruker";
    
    await kv.set(`notification:${receiverId}:${notificationId}`, {
      id: notificationId,
      userId: receiverId,
      type: "new_message",
      title: "Ny melding",
      message: `${senderName} sendte deg en melding`,
      read: false,
      createdAt: new Date().toISOString(),
      relatedId: requestId,
    });

    return c.json({ message, success: true });
  } catch (error) {
    console.error("Error sending message:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Get messages for a request
app.get("/make-server-8d200dba/messages/:requestId", async (c) => {
  try {
    const requestId = c.req.param("requestId");
    const userId = c.req.query("userId");
    
    const allMessages = await kv.getByPrefix(`message:${requestId}:`);
    
    // Sort by createdAt
    allMessages.sort((a: any, b: any) => 
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    // Mark messages as read if userId is the receiver
    if (userId) {
      for (const msg of allMessages) {
        if (msg.receiverId === userId && !msg.read) {
          msg.read = true;
          await kv.set(`message:${requestId}:${msg.id}`, msg);
        }
      }
    }

    return c.json({ messages: allMessages });
  } catch (error) {
    console.error("Error loading messages:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Get all conversations for a user
app.get("/make-server-8d200dba/conversations/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const allMessages = await kv.getByPrefix("message:");
    
    // Group messages by requestId
    const conversationsMap = new Map();
    
    for (const msg of allMessages) {
      if (msg.senderId === userId || msg.receiverId === userId) {
        if (!conversationsMap.has(msg.requestId)) {
          conversationsMap.set(msg.requestId, []);
        }
        conversationsMap.get(msg.requestId).push(msg);
      }
    }

    // Build conversation objects
    const conversations = [];
    for (const [requestId, messages] of conversationsMap.entries()) {
      const sortedMessages = messages.sort((a: any, b: any) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      
      const lastMessage = sortedMessages[0];
      const unreadCount = messages.filter((m: any) => 
        m.receiverId === userId && !m.read
      ).length;

      // Get the other user's ID
      const otherUserId = lastMessage.senderId === userId 
        ? lastMessage.receiverId 
        : lastMessage.senderId;

      // Get request details
      const request = await kv.get(`job:${requestId}`);
      
      // Get other user profile
      let otherUserProfile = await kv.get(`supplier-profile:${otherUserId}`);
      if (!otherUserProfile) {
        otherUserProfile = await kv.get(`customer-profile:${otherUserId}`);
      }

      conversations.push({
        requestId,
        requestTitle: request?.title || "Untitled Request",
        otherUser: {
          id: otherUserId,
          name: otherUserProfile?.name || otherUserProfile?.company || "Unknown User",
          image: otherUserProfile?.profileImage || "",
        },
        lastMessage,
        unreadCount,
      });
    }

    // Sort by last message time
    conversations.sort((a, b) => 
      new Date(b.lastMessage.createdAt).getTime() - new Date(a.lastMessage.createdAt).getTime()
    );

    return c.json({ conversations });
  } catch (error) {
    console.error("Error loading conversations:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// EMAIL SENDING
// ==========================================

// Send email using Resend API
async function sendEmail(to: string, subject: string, html: string, retryWithDefaultDomain = true) {
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  
  if (!resendApiKey) {
    console.warn("RESEND_API_KEY not configured - email not sent");
    return { success: false, error: "Email service not configured" };
  }

  // Check if API key looks valid (starts with re_)
  if (!resendApiKey.startsWith("re_")) {
    console.error("RESEND_API_KEY appears to be invalid - should start with 're_'");
    return { success: false, error: "Invalid API key format" };
  }

  try {
    // Using verified subdomain mail.handtverkeren.no with Resend
    // DNS records (SPF + DKIM) configured in Domeneshop for subdomain
    const fromEmail = "noreply@mail.handtverkeren.no";
    const fromName = "Håndtverkeren";
    
    console.log(`📧 Sending email to: ${to}, from: ${fromName} <${fromEmail}>`);
    console.log(`📧 API Key present: ${resendApiKey ? 'YES' : 'NO'}, starts with 're_': ${resendApiKey?.startsWith('re_')}`);
    
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: `${fromName} <${fromEmail}>`,
        to: [to],
        subject,
        html,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("❌ Email sending failed:", {
        statusCode: response.status,
        error: data,
        fromEmail,
        to
      });
      
      // Provide helpful error messages
      if (response.status === 401) {
        return { 
          success: false, 
          error: "API key is invalid. Please check your RESEND_API_KEY in Supabase secrets." 
        };
      } else if (response.status === 403) {
        // Check if it's the testing email restriction
        if (data.message?.includes("testing emails to your own email address")) {
          const userEmail = data.message.match(/\(([^)]+)\)/)?.[1];
          return { 
            success: false, 
            error: `Free Resend account can only send to ${userEmail}. Either verify a domain at resend.com/domains or test with that email address.` 
          };
        }
        return { 
          success: false, 
          error: `Domain not verified. Error: ${JSON.stringify(data)}` 
        };
      } else if (data.message) {
        return { success: false, error: data.message };
      }
      
      return { success: false, error: `Email failed with status ${response.status}: ${JSON.stringify(data)}` };
    }

    console.log("✅ Email sent successfully:", data.id);
    return { success: true, id: data.id };
  } catch (error) {
    console.error("Email sending error:", error);
    return { success: false, error: String(error) };
  }
}

// Email endpoint (for testing or manual sends)
app.post("/make-server-8d200dba/send-email", async (c) => {
  try {
    const { to, subject, html } = await c.req.json();
    
    if (!to || !subject || !html) {
      return c.json({ error: "Missing required fields: to, subject, html" }, 400);
    }

    const result = await sendEmail(to, subject, html);
    
    if (result.success) {
      return c.json({ success: true, emailId: result.id });
    } else {
      return c.json({ success: false, error: result.error }, 500);
    }
  } catch (error) {
    console.error("Error in send-email endpoint:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// TEST PILOT INVITATIONS
// ==========================================

// Generate unique invite code
function generateInviteCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Send test pilot invitation email
app.post("/make-server-8d200dba/invites/send", async (c) => {
  try {
    const { email, name, expiresInDays } = await c.req.json();
    
    if (!email || !name) {
      return c.json({ error: "Missing required fields: email, name" }, 400);
    }

    // Generate unique invite code
    const inviteCode = generateInviteCode();
    
    // Calculate expiration date
    const expiresAt = expiresInDays 
      ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000).toLocaleDateString('nb-NO')
      : null;

    // Store invitation in database
    const inviteId = `invite-${Date.now()}-${Math.random().toString(36).substring(7)}`;
    const invitation = {
      id: inviteId,
      code: inviteCode,
      email,
      name,
      status: 'sent',
      expiresAt: expiresAt,
      createdAt: new Date().toISOString(),
      usedAt: null,
      userId: null,
    };
    
    await kv.set(`testpilot-invite:${inviteCode}`, invitation);
    await kv.set(`testpilot-invite-by-email:${email}`, invitation);

    // Generate email HTML
    const emailHtml = getTestPilotInviteEmail({
      recipientName: name,
      recipientEmail: email,
      inviteCode,
      expiresAt: expiresAt || undefined,
    });

    // Send email
    const result = await sendEmail(
      email,
      "🎉 Du er invitert til Håndtverkeren Testpilot!",
      emailHtml
    );

    if (result.success) {
      return c.json({ 
        success: true, 
        invitation,
        emailId: result.id 
      });
    } else {
      // Mark as failed in database
      invitation.status = 'failed';
      invitation.error = result.error;
      await kv.set(`testpilot-invite:${inviteCode}`, invitation);
      
      return c.json({ 
        success: false, 
        error: result.error,
        invitation 
      }, 500);
    }
  } catch (error) {
    console.error("Error sending test pilot invitation:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Validate invite code
app.get("/make-server-8d200dba/invites/validate/:code", async (c) => {
  try {
    const code = c.req.param("code").toUpperCase();
    const invitation = await kv.get(`testpilot-invite:${code}`);

    if (!invitation) {
      return c.json({ valid: false, error: "Invalid invite code" }, 404);
    }

    if (invitation.status === 'used') {
      return c.json({ valid: false, error: "Invite code already used" });
    }

    if (invitation.expiresAt) {
      const expireDate = new Date(invitation.expiresAt);
      if (expireDate < new Date()) {
        return c.json({ valid: false, error: "Invite code expired" });
      }
    }

    return c.json({ 
      valid: true, 
      invitation: {
        code: invitation.code,
        name: invitation.name,
        expiresAt: invitation.expiresAt,
      }
    });
  } catch (error) {
    console.error("Error validating invite code:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Mark invite as used
app.post("/make-server-8d200dba/invites/use/:code", async (c) => {
  try {
    const code = c.req.param("code").toUpperCase();
    const { userId } = await c.req.json();

    if (!userId) {
      return c.json({ error: "userId is required" }, 400);
    }

    const invitation = await kv.get(`testpilot-invite:${code}`);

    if (!invitation) {
      return c.json({ error: "Invalid invite code" }, 404);
    }

    if (invitation.status === 'used') {
      return c.json({ error: "Invite code already used" }, 400);
    }

    // Mark as used
    invitation.status = 'used';
    invitation.usedAt = new Date().toISOString();
    invitation.userId = userId;
    
    await kv.set(`testpilot-invite:${code}`, invitation);

    return c.json({ success: true, invitation });
  } catch (error) {
    console.error("Error marking invite as used:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Get all invitations (admin)
app.get("/make-server-8d200dba/invites", async (c) => {
  try {
    const invitations = await kv.getByPrefix("testpilot-invite:");
    
    // Filter out duplicate entries (by-email entries)
    const uniqueInvites = invitations.filter((inv: any) => 
      inv.id && inv.id.startsWith('invite-')
    );
    
    // Sort by creation date
    uniqueInvites.sort((a: any, b: any) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return c.json({ invitations: uniqueInvites });
  } catch (error) {
    console.error("Error getting invitations:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// EMAIL TEMPLATE MANAGEMENT
// ==========================================

// Save email template
app.post("/make-server-8d200dba/settings/email-template", async (c) => {
  try {
    const { template } = await c.req.json();
    
    if (!template) {
      return c.json({ error: "Template is required" }, 400);
    }

    // Save template with versioning
    const version = Date.now();
    await kv.set("email-template:current", { template, version, updatedAt: new Date().toISOString() });
    await kv.set(`email-template:v${version}`, { template, version, updatedAt: new Date().toISOString() });

    return c.json({ success: true, version });
  } catch (error) {
    console.error("Error saving email template:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Get current email template
app.get("/make-server-8d200dba/settings/email-template", async (c) => {
  try {
    const data = await kv.get("email-template:current");
    
    if (!data) {
      return c.json({ template: null });
    }

    return c.json({ template: data.template, version: data.version, updatedAt: data.updatedAt });
  } catch (error) {
    console.error("Error getting email template:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Send test email with custom template
app.post("/make-server-8d200dba/invites/send-test", async (c) => {
  try {
    const { email, name, template } = await c.req.json();
    
    if (!email || !name) {
      return c.json({ error: "Missing required fields: email, name" }, 400);
    }

    // Generate test invite code
    const inviteCode = "TEST" + generateInviteCode().substring(4);
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('nb-NO');

    // Use custom template or default
    const emailHtml = template 
      ? getCustomTemplateEmail({ recipientName: name, recipientEmail: email, inviteCode, expiresAt }, template)
      : getTestPilotInviteEmail({ recipientName: name, recipientEmail: email, inviteCode, expiresAt });

    // Send email
    const result = await sendEmail(
      email,
      "🎉 [TEST] Du er invitert til Håndtverkeren Testpilot!",
      emailHtml
    );

    if (result.success) {
      return c.json({ success: true, emailId: result.id, inviteCode });
    } else {
      return c.json({ success: false, error: result.error }, 500);
    }
  } catch (error) {
    console.error("Error sending test email:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Helper function to generate email from custom template
function getCustomTemplateEmail(data: any, template: any): string {
  const { recipientName, inviteCode, expiresAt } = data;
  const greeting = template.greeting.replace('{{name}}', recipientName);
  
  return `
<!DOCTYPE html>
<html lang="no">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${template.mainHeading}</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #F8FAFC;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 0; padding: 0; background-color: #F8FAFC;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border-radius: 16px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); overflow: hidden;">
          <tr>
            <td style="background: linear-gradient(135deg, #17384E 0%, #1a4459 100%); padding: 48px 40px; text-align: center;">
              <h1 style="margin: 0; color: #FFFFFF; font-size: 32px; font-weight: 700;">🔨 Håndtverkeren</h1>
              <p style="margin: 12px 0 0 0; color: rgba(255, 255, 255, 0.9); font-size: 16px;">Norges smarteste håndverkerplattform</p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #E07B3E; height: 8px;"></td>
          </tr>
          <tr>
            <td style="padding: 48px 40px;">
              <h2 style="margin: 0 0 24px 0; color: #111827; font-size: 28px; font-weight: 700;">${greeting}</h2>
              <p style="margin: 0 0 24px 0; color: #374151; font-size: 16px; line-height: 1.6;">${template.introText}</p>
              
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 32px 0;">
                <tr>
                  <td style="background-color: #F0F9FF; border-left: 4px solid #3B82F6; padding: 24px; border-radius: 8px;">
                    <h3 style="margin: 0 0 16px 0; color: #1E40AF; font-size: 18px; font-weight: 600;">🎁 Som testpilot får du:</h3>
                    <ul style="margin: 0; padding: 0 0 0 20px; color: #374151; font-size: 15px; line-height: 1.8;">
                      ${template.benefitsList.map((b: string) => `<li style="margin-bottom: 8px;">${b}</li>`).join('')}
                    </ul>
                  </td>
                </tr>
              </table>

              <h3 style="margin: 32px 0 20px 0; color: #111827; font-size: 20px; font-weight: 600;">✨ Hva kan du gjøre?</h3>
              
              ${template.featuresList.map((f: any) => `
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FEF3F2; border-radius: 8px; padding: 16px; margin-bottom: 12px;">
                  <tr>
                    <td style="width: 48px; vertical-align: top;">
                      <div style="width: 40px; height: 40px; background-color: #E07B3E; border-radius: 8px; text-align: center; line-height: 40px; font-size: 20px;">${f.icon}</div>
                    </td>
                    <td style="padding-left: 16px;">
                      <h4 style="margin: 0 0 4px 0; color: #111827; font-size: 16px; font-weight: 600;">${f.title}</h4>
                      <p style="margin: 0; color: #6B7280; font-size: 14px; line-height: 1.5;">${f.description}</p>
                    </td>
                  </tr>
                </table>
              `).join('')}

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 32px 0;">
                <tr>
                  <td style="background: linear-gradient(135deg, #FEF3F2 0%, #FEE2E2 100%); border: 2px dashed #E07B3E; padding: 24px; border-radius: 12px; text-align: center;">
                    <p style="margin: 0 0 12px 0; color: #6B7280; font-size: 14px; font-weight: 500; text-transform: uppercase;">Din personlige invitasjonskode</p>
                    <div style="background-color: #FFFFFF; border-radius: 8px; padding: 16px; margin-bottom: 12px;">
                      <code style="font-family: monospace; font-size: 28px; font-weight: 700; color: #17384E; letter-spacing: 2px;">${inviteCode}</code>
                    </div>
                    ${expiresAt ? `<p style="margin: 0; color: #9CA3AF; font-size: 13px;">⏰ Gyldig til ${expiresAt}</p>` : ''}
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 40px 0;">
                <tr>
                  <td style="text-align: center;">
                    <a href="${getSignupUrl(inviteCode)}" style="display: inline-block; background-color: #E07B3E; color: #FFFFFF; text-decoration: none; font-size: 18px; font-weight: 600; padding: 16px 48px; border-radius: 12px;">${template.ctaButtonText}</a>
                  </td>
                </tr>
                <tr>
                  <td style="text-align: center; padding-top: 16px;">
                    <a href="${URLS.about}" style="display: inline-block; color: #17384E; text-decoration: none; font-size: 15px; font-weight: 500; padding: 12px 32px; border: 2px solid #17384E; border-radius: 12px;">${template.secondaryButtonText}</a>
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 32px 0 0 0;">
                <tr>
                  <td style="background-color: #FFFBEB; border-left: 4px solid #F59E0B; padding: 20px; border-radius: 8px;">
                    <p style="margin: 0; color: #92400E; font-size: 14px; line-height: 1.6;">
                      <strong>Trenger du hjelp?</strong><br>
                      Vi er her for deg! Send en e-post til <a href="mailto:${template.helpEmail}" style="color: #E07B3E; text-decoration: none; font-weight: 600;">${template.helpEmail}</a> eller ring oss på <a href="tel:${template.helpPhone}" style="color: #E07B3E; text-decoration: none; font-weight: 600;">${template.helpPhone}</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #F9FAFB; padding: 32px 40px; border-top: 1px solid #E5E7EB;">
              <p style="margin: 0 0 16px 0; text-align: center; color: #6B7280; font-size: 14px;">${template.footerText}</p>
              <p style="margin: 0; text-align: center; color: #9CA3AF; font-size: 12px; line-height: 1.5;">
                ${template.companyName} | Org.nr: ${template.companyOrgNr}<br>
                ${template.companyAddress}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

// ==========================================
// AI JOB ASSISTANT
// ==========================================

// Get predefined questions for a category
app.get("/make-server-8d200dba/ai/questions/:category", async (c) => {
  try {
    const category = c.req.param("category");
    const questions = jobQuestions[category];
    
    if (!questions) {
      return c.json({ error: "Category not found", questions: [] }, 404);
    }

    return c.json({ success: true, questions, category });
  } catch (error) {
    console.error("Error getting questions:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Generate AI job description
app.post("/make-server-8d200dba/ai/generate-description", async (c) => {
  try {
    const { category, initialDescription, answers } = await c.req.json();
    
    console.log("🔍 GENERATE DESCRIPTION REQUEST:");
    console.log("📊 Category:", category);
    console.log("📝 Initial Description:", initialDescription);
    console.log("📝 Answers:", JSON.stringify(answers, null, 2));
    
    if (!category) {
      console.error("❌ Missing category");
      return c.json({ error: "Kategori mangler" }, 400);
    }
    
    // initialDescription can be empty string - user wants AI to generate from scratch
    if (initialDescription === undefined || initialDescription === null) {
      console.error("❌ Missing initialDescription");
      return c.json({ error: "Beskrivelse mangler" }, 400);
    }
    
    if (!answers) {
      console.error("❌ Missing answers");
      return c.json({ error: "Svar mangler" }, 400);
    }

    // Generate description using AI
    console.log("🤖 Generating description...");
    const description = await generateJobDescription(category, initialDescription || "", answers);
    
    if (!description) {
      console.error("❌ Generated description is empty");
      return c.json({ error: "Kunne ikke generere beskrivelse" }, 500);
    }
    
    console.log("✅ Description generated:", description.substring(0, 100) + "...");
    
    // Estimate budget if possible
    console.log("💰 Estimating budget...");
    const budgetEstimate = estimateBudget(category, answers);
    console.log("✅ Budget estimate:", budgetEstimate);
    
    // Detect secondary trades needed
    console.log("🔍 Detecting secondary trades...");
    const secondaryJobs = detectSecondaryTrades(category, answers);
    console.log("🎯 DETECTED SECONDARY JOBS:", secondaryJobs.length);
    console.log("📋 Secondary Jobs Details:", JSON.stringify(secondaryJobs, null, 2));
    
    const secondaryJobPrompt = secondaryJobs.length > 0 
      ? generateSecondaryJobPrompt(secondaryJobs)
      : null;

    console.log("✅ RESPONSE DATA:", { 
      hasDescription: !!description,
      descriptionLength: description.length,
      hasBudgetEstimate: !!budgetEstimate,
      secondaryJobsCount: secondaryJobs.length,
      hasPrompt: !!secondaryJobPrompt
    });

    return c.json({ 
      success: true, 
      description,
      budgetEstimate,
      secondaryJobs,
      secondaryJobPrompt,
      category
    });
  } catch (error) {
    console.error("❌ Error generating description:", error);
    console.error("Error stack:", error instanceof Error ? error.stack : 'No stack');
    return c.json({ 
      error: error instanceof Error ? error.message : String(error),
      details: "Kunne ikke generere beskrivelse. Vennligst prøv igjen."
    }, 500);
  }
});

// GDPR: Export all user data
app.get("/make-server-8d200dba/gdpr/export/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const accessToken = c.req.header("Authorization")?.split(" ")[1];

    // Verify user is requesting their own data
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (!user || user.id !== userId) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    // Collect all user data
    const exportData: any = {
      exportedAt: new Date().toISOString(),
      userId,
      profile: null,
      jobs: [],
      offers: [],
      reviews: [],
      messages: [],
      notifications: [],
    };

    // Get profile based on role
    const supplierProfile = await kv.get(`supplier-profile:${userId}`);
    const customerProfile = await kv.get(`customer-profile:${userId}`);
    const adminProfile = await kv.get(`admin-profile:${userId}`);
    
    exportData.profile = supplierProfile || customerProfile || adminProfile || null;

    // Get all jobs (if customer)
    if (customerProfile) {
      const allJobs = await kv.getByPrefix("job:");
      exportData.jobs = allJobs.filter((job: any) => job.customerId === userId);
    }

    // Get all offers (if supplier)
    if (supplierProfile) {
      const allOffers = await kv.getByPrefix("offer:");
      exportData.offers = allOffers.filter((offer: any) => offer.supplierId === userId);
    }

    // Get reviews (both given and received)
    const allReviews = await kv.getByPrefix("review:");
    exportData.reviews = allReviews.filter(
      (review: any) => review.customerId === userId || review.supplierId === userId
    );

    // Get messages
    const allMessages = await kv.getByPrefix("message:");
    exportData.messages = allMessages.filter(
      (msg: any) => msg.senderId === userId || msg.recipientId === userId
    );

    // Get notifications
    const notifications = await kv.getByPrefix(`notification:${userId}:`);
    exportData.notifications = notifications;

    return c.json({
      success: true,
      data: exportData,
      message: "All dine data er eksportert i JSON-format. Du kan lagre dette lokalt.",
    });
  } catch (error) {
    console.error("GDPR export error:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// GDPR: Delete user account and all associated data
app.delete("/make-server-8d200dba/gdpr/delete/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const accessToken = c.req.header("Authorization")?.split(" ")[1];

    // Verify user is deleting their own account
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (!user || user.id !== userId) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    // Delete profile
    await kv.del(`supplier-profile:${userId}`);
    await kv.del(`customer-profile:${userId}`);
    await kv.del(`admin-profile:${userId}`);

    // Delete/anonymize jobs
    const allJobs = await kv.getByPrefix("job:");
    for (const job of allJobs.filter((j: any) => j.customerId === userId)) {
      // Anonymize instead of delete to preserve platform integrity
      job.customerId = "deleted-user";
      job.customerName = "Slettet bruker";
      await kv.set(`job:${job.id}`, job);
    }

    // Delete/anonymize offers
    const allOffers = await kv.getByPrefix("offer:");
    for (const offer of allOffers.filter((o: any) => o.supplierId === userId)) {
      offer.supplierId = "deleted-user";
      offer.supplierName = "Slettet leverandør";
      await kv.set(`offer:${offer.id}`, offer);
    }

    // Anonymize reviews
    const allReviews = await kv.getByPrefix("review:");
    for (const review of allReviews.filter(
      (r: any) => r.customerId === userId || r.supplierId === userId
    )) {
      if (review.customerId === userId) {
        review.customerId = "deleted-user";
        review.customerName = "Slettet bruker";
      }
      if (review.supplierId === userId) {
        review.supplierId = "deleted-user";
      }
      await kv.set(`review:${review.id}`, review);
    }

    // Delete messages
    const allMessages = await kv.getByPrefix("message:");
    for (const msg of allMessages.filter(
      (m: any) => m.senderId === userId || m.recipientId === userId
    )) {
      await kv.del(`message:${msg.id}`);
    }

    // Delete notifications
    const notifications = await kv.getByPrefix(`notification:${userId}:`);
    for (const notification of notifications) {
      await kv.del(`notification:${userId}:${notification.id}`);
    }

    // Delete from Supabase Auth
    const { error: deleteError } = await supabase.auth.admin.deleteUser(userId);
    if (deleteError) {
      console.error("Error deleting auth user:", deleteError);
    }

    return c.json({
      success: true,
      message: "Kontoen din og alle personopplysninger er slettet permanent. Noe innhold er anonymisert for å bevare plattformens integritet.",
    });
  } catch (error) {
    console.error("GDPR delete error:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// GDPR: Get user data summary (for account settings page)
app.get("/make-server-8d200dba/gdpr/summary/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const accessToken = c.req.header("Authorization")?.split(" ")[1];

    // Verify user
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    if (!user || user.id !== userId) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    // Count data
    const profile = await kv.get(`supplier-profile:${userId}`) || 
                    await kv.get(`customer-profile:${userId}`) || 
                    await kv.get(`admin-profile:${userId}`);

    const allJobs = await kv.getByPrefix("job:");
    const jobCount = allJobs.filter((job: any) => job.customerId === userId).length;

    const allOffers = await kv.getByPrefix("offer:");
    const offerCount = allOffers.filter((offer: any) => offer.supplierId === userId).length;

    const allReviews = await kv.getByPrefix("review:");
    const reviewCount = allReviews.filter(
      (review: any) => review.customerId === userId || review.supplierId === userId
    ).length;

    const allMessages = await kv.getByPrefix("message:");
    const messageCount = allMessages.filter(
      (msg: any) => msg.senderId === userId || msg.recipientId === userId
    ).length;

    const notifications = await kv.getByPrefix(`notification:${userId}:`);
    const notificationCount = notifications.length;

    return c.json({
      success: true,
      summary: {
        profileExists: !!profile,
        accountCreated: profile?.createdAt || user.created_at,
        dataTypes: {
          jobs: jobCount,
          offers: offerCount,
          reviews: reviewCount,
          messages: messageCount,
          notifications: notificationCount,
        },
        personalInfo: {
          name: profile?.name || user.user_metadata?.name,
          email: user.email,
          role: profile?.role || user.user_metadata?.role,
        }
      }
    });
  } catch (error) {
    console.error("GDPR summary error:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// LIVE CHAT WITH AI
// ==========================================

// Send chat message and get AI response
app.post("/make-server-8d200dba/chat/message", async (c) => {
  try {
    const { sessionId, message, userEmail, userName, messages } = await c.req.json();

    if (!sessionId || !message) {
      return c.json({ error: "Session ID og melding er påkrevd" }, 400);
    }

    // Get or create chat session
    let chatSession = await kv.get(`chat-session:${sessionId}`);
    if (!chatSession) {
      chatSession = {
        id: sessionId,
        userEmail: userEmail || "anonymous",
        userName: userName || "Gjest",
        messages: [],
        createdAt: new Date().toISOString(),
        lastActivity: new Date().toISOString(),
        status: "active", // active, resolved, escalated
      };
    }

    // Add user message
    const userMessage = {
      role: "user",
      content: message,
      timestamp: new Date().toISOString(),
    };
    chatSession.messages.push(userMessage);

    // Generate AI response
    const aiReply = await generateChatResponse(message, messages || chatSession.messages);

    // Add AI response
    const aiMessage = {
      role: "assistant",
      content: aiReply,
      timestamp: new Date().toISOString(),
    };
    chatSession.messages.push(aiMessage);

    // Update session
    chatSession.lastActivity = new Date().toISOString();
    await kv.set(`chat-session:${sessionId}`, chatSession);

    // Check if message should be escalated to admin (contains keywords)
    const escalationKeywords = ["urgent", "haster", "klage", "problem", "feil", "bug", "ikke fungerer"];
    const shouldEscalate = escalationKeywords.some(keyword => message.toLowerCase().includes(keyword));

    if (shouldEscalate && chatSession.status === "active") {
      chatSession.status = "escalated";
      await kv.set(`chat-session:${sessionId}`, chatSession);
      
      // Notify admin (create notification)
      const adminNotificationId = `admin-chat-${Date.now()}`;
      await kv.set(`admin-notification:${adminNotificationId}`, {
        type: "chat_escalation",
        sessionId,
        userEmail: chatSession.userEmail,
        userName: chatSession.userName,
        message,
        timestamp: new Date().toISOString(),
      });
    }

    return c.json({
      success: true,
      reply: aiReply,
      sessionId,
    });
  } catch (error) {
    console.error("Chat message error:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Get chat history
app.get("/make-server-8d200dba/chat/history/:sessionId", async (c) => {
  try {
    const sessionId = c.req.param("sessionId");
    const chatSession = await kv.get(`chat-session:${sessionId}`);

    if (!chatSession) {
      return c.json({ messages: [] });
    }

    return c.json({
      success: true,
      messages: chatSession.messages || [],
      status: chatSession.status,
    });
  } catch (error) {
    console.error("Chat history error:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Admin: Get all active chat sessions
app.get("/make-server-8d200dba/admin/chat/sessions", async (c) => {
  try {
    const allSessions = await kv.getByPrefix("chat-session:");
    
    // Sort by last activity (most recent first)
    const sortedSessions = allSessions.sort((a: any, b: any) => {
      return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime();
    });

    return c.json({
      success: true,
      sessions: sortedSessions,
      total: sortedSessions.length,
    });
  } catch (error) {
    console.error("Error fetching chat sessions:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Admin: Get escalated chats
app.get("/make-server-8d200dba/admin/chat/escalated", async (c) => {
  try {
    const allSessions = await kv.getByPrefix("chat-session:");
    const escalatedSessions = allSessions.filter((session: any) => session.status === "escalated");

    return c.json({
      success: true,
      sessions: escalatedSessions,
      total: escalatedSessions.length,
    });
  } catch (error) {
    console.error("Error fetching escalated chats:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Admin: Send manual response
app.post("/make-server-8d200dba/admin/chat/respond", async (c) => {
  try {
    const { sessionId, message, adminName } = await c.req.json();

    if (!sessionId || !message) {
      return c.json({ error: "Session ID og melding er påkrevd" }, 400);
    }

    const chatSession = await kv.get(`chat-session:${sessionId}`);
    if (!chatSession) {
      return c.json({ error: "Chat-sesjon ikke funnet" }, 404);
    }

    // Add admin message
    const adminMessage = {
      role: "assistant",
      content: `[Kundeservice - ${adminName || "Admin"}]\n\n${message}`,
      timestamp: new Date().toISOString(),
      isHuman: true,
    };
    chatSession.messages.push(adminMessage);
    chatSession.lastActivity = new Date().toISOString();
    chatSession.status = "resolved";

    await kv.set(`chat-session:${sessionId}`, chatSession);

    return c.json({
      success: true,
      message: "Svar sendt til bruker",
    });
  } catch (error) {
    console.error("Admin response error:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// ==========================================
// ADMIN: SUPPLIER APPROVAL SYSTEM
// ==========================================

// Get all supplier registrations
app.get("/make-server-8d200dba/admin/supplier-registrations", async (c) => {
  try {
    // Get all pending supplier registrations
    const pendingSuppliers = await kv.getByPrefix("pending-supplier:");
    
    // Sort by submission date (newest first)
    const registrations = pendingSuppliers.sort((a: any, b: any) => {
      return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
    });

    return c.json({ 
      success: true, 
      registrations,
      count: registrations.length 
    });
  } catch (error) {
    console.error("Error fetching supplier registrations:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Approve supplier registration
app.post("/make-server-8d200dba/admin/approve-supplier", async (c) => {
  try {
    const { email } = await c.req.json();
    
    if (!email) {
      return c.json({ error: "E-post er påkrevd" }, 400);
    }

    // Get pending registration
    const registration = await kv.get(`pending-supplier:${email.toLowerCase()}`);
    
    if (!registration) {
      return c.json({ error: "Fant ikke registrering" }, 404);
    }

    if (registration.status !== "pending") {
      return c.json({ error: "Registrering er allerede behandlet" }, 400);
    }

    // Create Supabase user
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );

    let userId: string;

    // Try to create user, or get existing user if already exists
    const { data: userData, error: createError } = await supabase.auth.admin.createUser({
      email: registration.email,
      password: registration.password,
      user_metadata: { 
        name: registration.name,
        role: "supplier",
        company: registration.company,
      },
      email_confirm: true, // Auto-confirm since email server isn't configured
    });

    if (createError) {
      // Check if user already exists
      if (createError.message.includes("already been registered")) {
        console.log("User already exists, fetching existing user...");
        
        // Get existing user by email
        const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers();
        
        if (listError) {
          console.error("Error listing users:", listError);
          return c.json({ error: `Kunne ikke hente bruker: ${listError.message}` }, 500);
        }

        const existingUser = existingUsers.users.find(u => u.email === registration.email);
        
        if (!existingUser) {
          return c.json({ error: "Bruker eksisterer, men kunne ikke finnes" }, 500);
        }

        userId = existingUser.id;
        
        // Update user metadata to ensure role is set
        await supabase.auth.admin.updateUserById(userId, {
          user_metadata: {
            name: registration.name,
            role: "supplier",
            company: registration.company,
          }
        });
        
        console.log("Using existing user:", userId);
      } else {
        console.error("Error creating user:", createError);
        return c.json({ error: `Kunne ikke opprette bruker: ${createError.message}` }, 500);
      }
    } else {
      userId = userData.user.id;
      console.log("Created new user:", userId);
    }

    // Create supplier profile
    const supplierProfile = {
      id: userId,
      email: registration.email,
      name: registration.name,
      company: registration.company,
      phone: registration.phone || "",
      orgNumber: registration.orgNumber || "",
      categories: registration.category ? [registration.category] : [],
      certifications: registration.certifications || [],
      verified: true,
      memberSince: new Date().getFullYear().toString(),
      completedJobs: 0,
      rating: 0,
      reviewCount: 0,
      responseTime: "< 24 timer",
      responseRate: 0,
      bio: "",
      location: "Norge",
      insurance: false,
      createdAt: new Date().toISOString(),
    };

    await kv.set(`supplier-profile:${userId}`, supplierProfile);

    // Update registration status
    registration.status = "approved";
    registration.approvedAt = new Date().toISOString();
    registration.userId = userId;
    await kv.set(`pending-supplier:${email.toLowerCase()}`, registration);

    // Send approval email
    const approvalEmail = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F8FAFC;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC; padding: 40px 0;">
            <tr>
              <td align="center">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #17384E 0%, #E07B3E 100%); padding: 48px 40px; text-align: center;">
                      <h1 style="margin: 0; color: #FFFFFF; font-size: 32px; font-weight: 700; letter-spacing: -0.5px;">🎉 Velkommen til Håndtverkeren!</h1>
                      <p style="margin: 12px 0 0 0; color: #E5E7EB; font-size: 16px;">Din søknad er godkjent</p>
                    </td>
                  </tr>

                  <!-- Body -->
                  <tr>
                    <td style="padding: 48px 40px;">
                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Hei <strong>${registration.name}</strong>,
                      </p>
                      
                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Gratulerer! Du er nå godkjent som testpilot på Håndtverkeren-plattformen! 🚀
                      </p>

                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Du kan nå logge inn og begynne å motta kundeforespørsler. Som testpilot får du:
                      </p>

                      <ul style="margin: 0 0 24px 0; padding-left: 24px; color: #111827; font-size: 16px; line-height: 1.8;">
                        <li>Gratis tilgang til plattformen i testperioden</li>
                        <li>Ubegrenset antall kundeforespørsler</li>
                        <li>Profesjonell tilbudskalkulator</li>
                        <li>Komplett leverandør-dashboard</li>
                        <li>Direkte kommunikasjon med kunder</li>
                      </ul>

                      <!-- CTA Button -->
                      <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 32px 0;">
                        <tr>
                          <td style="border-radius: 8px; background: linear-gradient(135deg, #17384E 0%, #E07B3E 100%);">
                            <a href="https://handtverkeren.no/leverandor-logg-inn" style="display: inline-block; padding: 16px 32px; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 16px;">
                              Logg inn nå →
                            </a>
                          </td>
                        </tr>
                      </table>

                      <div style="background-color: #F9FAFB; border-radius: 8px; padding: 24px; margin: 24px 0;">
                        <p style="margin: 0 0 12px 0; color: #6B7280; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">
                          Dine innloggingsdetaljer:
                        </p>
                        <p style="margin: 0; color: #111827; font-size: 14px;">
                          <strong>E-post:</strong> ${registration.email}
                        </p>
                        <p style="margin: 8px 0 0 0; color: #6B7280; font-size: 13px;">
                          Bruk passordet du oppga ved registrering
                        </p>
                      </div>

                      <p style="margin: 24px 0 0 0; color: #6B7280; font-size: 14px; line-height: 1.6;">
                        Hvis du har spørsmål, ta kontakt med oss på <a href="mailto:kundeservice@handtverkeren.no" style="color: #E07B3E; text-decoration: none;">kundeservice@handtverkeren.no</a>
                      </p>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #F9FAFB; padding: 24px 40px; border-top: 1px solid #E5E7EB;">
                      <p style="margin: 0; color: #6B7280; font-size: 12px; text-align: center; line-height: 1.5;">
                        © ${new Date().getFullYear()} Håndtverkeren. Alle rettigheter reservert.<br>
                        <a href="https://handtverkeren.no/personvern" style="color: #E07B3E; text-decoration: none;">Personvernerklæring</a> • 
                        <a href="https://handtverkeren.no/vilkar" style="color: #E07B3E; text-decoration: none;">Vilkår og betingelser</a>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    try {
      const resendApiKey = Deno.env.get("RESEND_API_KEY");
      if (!resendApiKey) {
        console.error("RESEND_API_KEY not configured");
      } else {
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Håndtverkeren <noreply@mail.handtverkeren.no>",
            to: [registration.email],
            subject: "Velkommen til Håndtverkeren - Du er godkjent! 🎉",
            html: approvalEmail,
          }),
        });

        if (!emailResponse.ok) {
          const emailError = await emailResponse.text();
          console.error("Failed to send approval email:", emailError);
        } else {
          console.log("Approval email sent successfully to:", registration.email);
        }
      }
    } catch (emailError) {
      console.error("Error sending approval email:", emailError);
      // Don't fail the whole request if email fails
    }

    return c.json({ 
      success: true,
      message: "Leverandør godkjent og bruker opprettet",
      userId: userId
    });
  } catch (error) {
    console.error("Error approving supplier:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Reject supplier registration
app.post("/make-server-8d200dba/admin/reject-supplier", async (c) => {
  try {
    const { email, reason } = await c.req.json();
    
    if (!email || !reason) {
      return c.json({ error: "E-post og begrunnelse er påkrevd" }, 400);
    }

    // Get pending registration
    const registration = await kv.get(`pending-supplier:${email.toLowerCase()}`);
    
    if (!registration) {
      return c.json({ error: "Fant ikke registrering" }, 404);
    }

    if (registration.status !== "pending") {
      return c.json({ error: "Registrering er allerede behandlet" }, 400);
    }

    // Update registration status
    registration.status = "rejected";
    registration.rejectedAt = new Date().toISOString();
    registration.rejectionReason = reason;
    await kv.set(`pending-supplier:${email.toLowerCase()}`, registration);

    // Send rejection email
    const rejectionEmail = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F8FAFC;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC; padding: 40px 0;">
            <tr>
              <td align="center">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #17384E 0%, #E07B3E 100%); padding: 48px 40px; text-align: center;">
                      <h1 style="margin: 0; color: #FFFFFF; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">Angående din søknad</h1>
                      <p style="margin: 12px 0 0 0; color: #E5E7EB; font-size: 16px;">Håndtverkeren testpilot-program</p>
                    </td>
                  </tr>

                  <!-- Body -->
                  <tr>
                    <td style="padding: 48px 40px;">
                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Hei <strong>${registration.name}</strong>,
                      </p>
                      
                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Takk for din interesse i Håndtverkeren testpilot-programmet.
                      </p>

                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Dessverre kan vi ikke godkjenne din søknad på dette tidspunktet.
                      </p>

                      <div style="background-color: #FEF2F2; border-left: 4px solid #EF4444; border-radius: 8px; padding: 16px; margin: 24px 0;">
                        <p style="margin: 0; color: #991B1B; font-size: 14px; font-weight: 600;">
                          Begrunnelse:
                        </p>
                        <p style="margin: 8px 0 0 0; color: #7F1D1D; font-size: 14px; line-height: 1.6;">
                          ${reason}
                        </p>
                      </div>

                      <p style="margin: 24px 0 0 0; color: #6B7280; font-size: 14px; line-height: 1.6;">
                        Hvis du har spørsmål eller ønsker mer informasjon, kan du kontakte oss på <a href="mailto:kundeservice@handtverkeren.no" style="color: #E07B3E; text-decoration: none;">kundeservice@handtverkeren.no</a>
                      </p>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #F9FAFB; padding: 24px 40px; border-top: 1px solid #E5E7EB;">
                      <p style="margin: 0; color: #6B7280; font-size: 12px; text-align: center; line-height: 1.5;">
                        © ${new Date().getFullYear()} Håndtverkeren. Alle rettigheter reservert.<br>
                        <a href="https://handtverkeren.no/personvern" style="color: #E07B3E; text-decoration: none;">Personvernerklæring</a> • 
                        <a href="https://handtverkeren.no/vilkar" style="color: #E07B3E; text-decoration: none;">Vilkår og betingelser</a>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    try {
      const resendApiKey = Deno.env.get("RESEND_API_KEY");
      if (!resendApiKey) {
        console.error("RESEND_API_KEY not configured");
      } else {
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Håndtverkeren <noreply@mail.handtverkeren.no>",
            to: [registration.email],
            subject: "Angående din søknad til Håndtverkeren",
            html: rejectionEmail,
          }),
        });

        if (!emailResponse.ok) {
          const emailError = await emailResponse.text();
          console.error("Failed to send rejection email:", emailError);
        } else {
          console.log("Rejection email sent successfully to:", registration.email);
        }
      }
    } catch (emailError) {
      console.error("Error sending rejection email:", emailError);
      // Don't fail the whole request if email fails
    }

    return c.json({ 
      success: true,
      message: "Leverandør avslått og melding sendt"
    });
  } catch (error) {
    console.error("Error rejecting supplier:", error);
    return c.json({ error: String(error) }, 500);
  }
});

// Remove/deactivate supplier
app.post("/make-server-8d200dba/admin/remove-supplier", async (c) => {
  try {
    const { email, reason } = await c.req.json();
    
    if (!email) {
      return c.json({ error: "E-post er påkrevd" }, 400);
    }

    // Get registration (might be approved or pending)
    const registration = await kv.get(`pending-supplier:${email.toLowerCase()}`);
    
    if (!registration) {
      return c.json({ error: "Fant ikke leverandør" }, 404);
    }

    // Create Supabase client
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );

    // Delete supplier profile if they have one
    if (registration.userId) {
      await kv.del(`supplier-profile:${registration.userId}`);
      
      // Delete Supabase auth user
      try {
        await supabase.auth.admin.deleteUser(registration.userId);
        console.log(`Deleted user account: ${registration.userId}`);
      } catch (authError) {
        console.error("Error deleting auth user:", authError);
        // Continue even if auth deletion fails
      }
    }

    // Delete the registration record
    await kv.del(`pending-supplier:${email.toLowerCase()}`);

    // Send removal notification email
    const removalEmail = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F8FAFC;">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #F8FAFC; padding: 40px 0;">
            <tr>
              <td align="center">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #7C3AED 0%, #DC2626 100%); padding: 48px 40px; text-align: center;">
                      <h1 style="margin: 0; color: #FFFFFF; font-size: 32px; font-weight: 700; letter-spacing: -0.5px;">Konto fjernet</h1>
                      <p style="margin: 12px 0 0 0; color: #E5E7EB; font-size: 16px;">Håndtverkeren</p>
                    </td>
                  </tr>

                  <!-- Body -->
                  <tr>
                    <td style="padding: 48px 40px;">
                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Hei <strong>${registration.name}</strong>,
                      </p>
                      
                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Din leverandør-konto på Håndtverkeren-plattformen har blitt fjernet av administratoren.
                      </p>

                      ${reason ? `
                      <div style="background-color: #FEF2F2; border-left: 4px solid #DC2626; padding: 16px 20px; margin: 24px 0; border-radius: 4px;">
                        <p style="margin: 0; color: #991B1B; font-size: 14px; line-height: 1.6;">
                          <strong>Begrunnelse:</strong><br>
                          ${reason}
                        </p>
                      </div>
                      ` : ''}

                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Dette innebærer at:
                      </p>

                      <ul style="margin: 0 0 24px 0; padding-left: 24px; color: #111827; font-size: 16px; line-height: 1.8;">
                        <li>Du kan ikke lenger logge inn på plattformen</li>
                        <li>Din leverandørprofil er deaktivert</li>
                        <li>Du vil ikke motta flere kundeforespørsler</li>
                        <li>Alle data knyttet til din konto er slettet</li>
                      </ul>

                      <p style="margin: 0 0 24px 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Hvis du mener dette er en feil eller har spørsmål, ta kontakt med oss på <a href="mailto:kundeservice@handtverkeren.no" style="color: #E07B3E; text-decoration: none;">kundeservice@handtverkeren.no</a>.
                      </p>

                      <p style="margin: 0; color: #111827; font-size: 16px; line-height: 1.6;">
                        Med vennlig hilsen,<br>
                        <strong>Teamet hos Håndtverkeren</strong>
                      </p>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #F9FAFB; padding: 24px 40px; border-top: 1px solid #E5E7EB;">
                      <p style="margin: 0; color: #6B7280; font-size: 12px; text-align: center; line-height: 1.5;">
                        © ${new Date().getFullYear()} Håndtverkeren. Alle rettigheter reservert.<br>
                        <a href="https://handtverkeren.no/personvern" style="color: #E07B3E; text-decoration: none;">Personvernerklæring</a> • 
                        <a href="https://handtverkeren.no/vilkar" style="color: #E07B3E; text-decoration: none;">Vilkår og betingelser</a>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    try {
      const resendApiKey = Deno.env.get("RESEND_API_KEY");
      if (!resendApiKey) {
        console.error("RESEND_API_KEY not configured");
      } else {
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Håndtverkeren <noreply@mail.handtverkeren.no>",
            to: [registration.email],
            subject: "Din konto er fjernet - Håndtverkeren",
            html: removalEmail,
          }),
        });

        if (!emailResponse.ok) {
          const emailError = await emailResponse.text();
          console.error("Failed to send removal email:", emailError);
        } else {
          console.log("Removal email sent successfully to:", registration.email);
        }
      }
    } catch (emailError) {
      console.error("Error sending removal email:", emailError);
      // Don't fail the whole request if email fails
    }

    return c.json({ 
      success: true,
      message: "Leverandør fjernet og varsling sendt"
    });
  } catch (error) {
    console.error("Error removing supplier:", error);
    return c.json({ error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);