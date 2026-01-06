import nodemailer from "nodemailer";
import EmailLog from "../models/EmailLog.js";
import dotenv from "dotenv";
dotenv.config();

/**
 * Email Service (SMTP Version)
 * Handles all email sending functionality using Nodemailer
 * Supports Gmail, Outlook, or any SMTP server
 */

// Create reusable transporter with anti-spam settings
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    // Anti-spam and deliverability settings
    tls: {
      rejectUnauthorized: true,
      minVersion: 'TLSv1.2',
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 30000,
  });
};

// Send confirmation email to customer
export const sendCustomerConfirmation = async (orderData, leadData) => {
  const { orderId, programName, amount, paymentPlan, secondPaymentDueDate } = orderData;
  const { name, email } = leadData;

  // Format second payment date if available
  const formattedSecondPaymentDate = secondPaymentDueDate
    ? new Date(secondPaymentDueDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    : null;

  const mailOptions = {
    from: `"KinetiCoders Team" <${process.env.EMAIL_FROM}>`,
    to: email,
    replyTo: process.env.ADMIN_EMAIL,
    subject: `Welcome to KinetiCoders! 🎉 Order #${orderId}`,
    text: `
Congratulations, ${name}!

Your Website Package is Confirmed!

Thank you for your purchase! Your order has been confirmed and you're ready to get your professional website built.

ORDER DETAILS
-------------
Order Number: #${orderId}
Package: ${programName}
Amount Paid: $${amount}
${paymentPlan === "split" ? `\nNext Payment: $${amount}\nDue Date: ${formattedSecondPaymentDate}\n(Will be automatically charged to your saved payment method)` : ""}

WHAT'S NEXT?
------------
✓ Our team will contact you within 24 hours
✓ We'll gather your requirements and preferences
✓ Your website will be delivered as scheduled!

Click here to access your dashboard: ${process.env.FRONTEND_URL}/tutorial

${paymentPlan === "split" ? `\nIMPORTANT: Your payment method has been saved securely. The second payment of $${amount} will be automatically charged on ${formattedSecondPaymentDate}.\n` : ""}

Need help?
Contact us at info@kineticoders.com

© ${new Date().getFullYear()} KinetiCoders. All rights reserved.

Privacy Policy: ${process.env.FRONTEND_URL}/privacy
Terms of Service: ${process.env.FRONTEND_URL}/terms
    `,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1f2937 0%, #000000 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
          .order-details { background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .detail-row { display: flex; justify-content: space-between; margin: 10px 0; }
          .button { display: inline-block; background: #1f2937; color: white !important; padding: 15px 30px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; }
          .checkmark { color: #10b981; font-size: 20px; }
          .alert-box { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 4px; }
          a { color: #1f2937; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Congratulations, ${name}!</h1>
            <p style="font-size: 18px; margin-top: 10px;">Your Website Package is Confirmed!</p>
          </div>

          <div class="content">
            <h2>Order Confirmation</h2>
            <p>Thank you for your purchase! Your order has been confirmed and you're ready to get your professional website built.</p>

            <div class="order-details">
              <h3>Order Details</h3>
              <div class="detail-row">
                <span><strong>Order Number:</strong></span>
                <span>#${orderId}</span>
              </div>
              <div class="detail-row">
                <span><strong>Package:</strong></span>
                <span>${programName}</span>
              </div>
              <div class="detail-row">
                <span><strong>Amount Paid:</strong></span>
                <span style="color: #10b981; font-weight: bold;">$${amount}</span>
              </div>
              ${
                paymentPlan === "split"
                  ? `
              <div class="detail-row">
                <span><strong>Next Payment:</strong></span>
                <span>$${amount}</span>
              </div>
              <div class="detail-row">
                <span><strong>Due Date:</strong></span>
                <span>${formattedSecondPaymentDate}</span>
              </div>
              `
                  : ""
              }
            </div>

            ${
              paymentPlan === "split"
                ? `
            <div class="alert-box">
              <p style="margin: 0; color: #92400e;">
                <strong>⚠️ Auto-Payment Scheduled:</strong><br>
                Your payment method has been saved securely. The second payment of <strong>$${amount}</strong> will be automatically charged on <strong>${formattedSecondPaymentDate}</strong>.
              </p>
            </div>
            `
                : ""
            }

            <h3>What's Next?</h3>
            <ul style="line-height: 2;">
              <li><span class="checkmark">✓</span> Our team will contact you within 24 hours</li>
              <li><span class="checkmark">✓</span> We'll gather your requirements and preferences</li>
              <li><span class="checkmark">✓</span> Your website will be delivered as scheduled!</li>
            </ul>

            <div style="text-align: center;">
              <a href="${process.env.FRONTEND_URL}/tutorial" class="button">
                ACCESS YOUR DASHBOARD
              </a>
            </div>

            <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <strong>Need help?</strong><br>
              Contact us at <a href="mailto:info@kineticoders.com">info@kineticoders.com</a>
            </p>
          </div>

          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} KinetiCoders. All rights reserved.</p>
            <p>
              <a href="${process.env.FRONTEND_URL}/privacy" style="color: #1f2937; text-decoration: none;">Privacy Policy</a> |
              <a href="${process.env.FRONTEND_URL}/terms" style="color: #1f2937; text-decoration: none;">Terms of Service</a>
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail(mailOptions);

    await EmailLog.create({
      orderId,
      recipient: email,
      emailType: "confirmation",
      subject: mailOptions.subject,
      status: "sent",
      provider: "smtp",
      providerMessageId: info.messageId,
    });

    console.log(`✅ Confirmation email sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error("❌ Error sending confirmation email:", error);

    await EmailLog.create({
      orderId,
      recipient: email,
      emailType: "confirmation",
      subject: mailOptions.subject,
      status: "failed",
      provider: "smtp",
      errorMessage: error.message,
    });

    throw error;
  }
};

// Send notification email to admin
export const sendAdminNotification = async (orderData, leadData) => {
  const { orderId, programName, amount, websiteType, timeline, paymentPlan } = orderData;
  const { name, email, phone } = leadData;

  const mailOptions = {
    from: `"KinetiCoders System" <${process.env.EMAIL_FROM}>`,
    to: process.env.ADMIN_EMAIL,
    replyTo: email,
    subject: `New Order: ${programName} - ${name}`,
    text: `
NEW ORDER RECEIVED!

ORDER DETAILS
-------------
Order ID: #${orderId}
Package: ${programName}
Amount: $${amount}
Payment Plan: ${paymentPlan === 'split' ? 'Split (2 payments)' : 'One-time'}

CUSTOMER INFORMATION
--------------------
Name: ${name}
Email: ${email}
Phone: ${phone}
Website Type: ${websiteType}
Timeline: ${timeline}

---
This is an automated notification from KinetiCoders.com
    `,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1f2937; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #ffffff; padding: 20px; border: 1px solid #e5e7eb; }
          .info-block { background: #f9fafb; padding: 15px; margin: 10px 0; border-radius: 4px; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔔 New Order Received!</h1>
          </div>

          <div class="content">
            <div class="info-block">
              <h3>Order Details</h3>
              <p><strong>Order ID:</strong> #${orderId}</p>
              <p><strong>Package:</strong> ${programName}</p>
              <p><strong>Amount:</strong> $${amount}</p>
              <p><strong>Payment Plan:</strong> ${paymentPlan === 'split' ? 'Split (2 payments)' : 'One-time'}</p>
            </div>

            <div class="info-block">
              <h3>Customer Information</h3>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Website Type:</strong> ${websiteType}</p>
              <p><strong>Timeline:</strong> ${timeline}</p>
            </div>
          </div>

          <div class="footer">
            <p>This is an automated notification from KinetiCoders.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail(mailOptions);

    await EmailLog.create({
      orderId,
      recipient: process.env.ADMIN_EMAIL,
      emailType: "notification",
      subject: mailOptions.subject,
      status: "sent",
      provider: "smtp",
      providerMessageId: info.messageId,
    });

    console.log(`✅ Admin notification sent`);
    return { success: true };
  } catch (error) {
    console.error("❌ Error sending admin notification:", error);

    await EmailLog.create({
      orderId,
      recipient: process.env.ADMIN_EMAIL,
      emailType: "notification",
      subject: mailOptions.subject,
      status: "failed",
      provider: "smtp",
      errorMessage: error.message,
    });

    throw error;
  }
};

// Send lead capture notification to admin
export const sendLeadNotification = async (leadData) => {
  const { name, email, phone, source } = leadData;

  const mailOptions = {
    from: `"KinetiCoders System" <${process.env.EMAIL_FROM}>`,
    to: process.env.ADMIN_EMAIL,
    replyTo: email,
    subject: `New Lead: ${name}`,
    text: `
NEW LEAD CAPTURED!

LEAD INFORMATION
----------------
Name: ${name}
Email: ${email}
Phone: ${phone}
Source: ${source || 'organic'}

---
This is an automated notification from KinetiCoders.com
    `,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #10b981; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #ffffff; padding: 20px; border: 1px solid #e5e7eb; }
          .info-block { background: #f0fdf4; padding: 15px; margin: 10px 0; border-radius: 4px; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎯 New Lead Captured!</h1>
          </div>

          <div class="content">
            <div class="info-block">
              <h3>Lead Information</h3>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Source:</strong> ${source || 'organic'}</p>
            </div>
          </div>

          <div class="footer">
            <p>This is an automated notification from KinetiCoders.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail(mailOptions);

    // Don't log to EmailLog for lead notifications (no orderId yet)
    console.log(`✅ Lead notification sent to ${process.env.ADMIN_EMAIL}`);
    return { success: true };
  } catch (error) {
    console.error("❌ Error sending lead notification:", error);

    // Don't throw error for lead notification - we don't want to block lead creation
    return { success: false, error: error.message };
  }
};

// Send intake form confirmation to customer
export const sendIntakeFormCustomerConfirmation = async (orderData, leadData) => {
  const { orderId, programName } = orderData;
  const { name, email } = leadData;

  const mailOptions = {
    from: `"KinetiCoders Team" <${process.env.EMAIL_FROM}>`,
    to: email,
    replyTo: process.env.ADMIN_EMAIL,
    subject: `Thank You! Your Website Details Received - Order #${orderId}`,
    // Anti-spam headers
    headers: {
      'X-Priority': '1',
      'X-MSMail-Priority': 'High',
      'Importance': 'high',
      'X-Mailer': 'KinetiCoders Notification System',
      'X-Application': 'KinetiCoders',
      'Message-ID': `<intake-${orderId}-${Date.now()}@kineticoders.com>`,
    },
    text: `
Hi ${name},

Thank you for submitting your website details!

We've received your comprehensive intake form for your ${programName} package.

WHAT'S NEXT?
-----------
✓ Our team will review your requirements within 24 hours
✓ We'll reach out if we need any clarification
✓ Your website build will begin according to your selected timeline
✓ You'll receive regular updates throughout the process

If you have any questions, feel free to reply to this email or contact us at ${process.env.ADMIN_EMAIL}.

Best regards,
The KinetiCoders Team

---
Order ID: #${orderId}
    `,
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <title>Intake Form Received - KinetiCoders</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f3f4f6; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f3f4f6; }
          .header { background: #1f2937; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; }
          .success-icon { font-size: 48px; margin-bottom: 10px; }
          .steps { background: #f9fafb; padding: 20px; margin: 20px 0; border-radius: 8px; }
          .step { margin: 10px 0; padding-left: 25px; position: relative; }
          .step:before { content: "✓"; position: absolute; left: 0; color: #10b981; font-weight: bold; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
          .button { display: inline-block; padding: 12px 24px; background: #1f2937; color: white !important; text-decoration: none; border-radius: 6px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="success-icon">✅</div>
            <h1>Thank You, ${name}!</h1>
            <p>Your Website Details Have Been Received</p>
          </div>

          <div class="content">
            <p>We've successfully received your detailed intake form for your <strong>${programName}</strong> package.</p>

            <div class="steps">
              <h3 style="margin-top: 0;">What Happens Next?</h3>
              <div class="step">Our team will review your requirements within 24 hours</div>
              <div class="step">We'll reach out if we need any clarification</div>
              <div class="step">Your website build will begin according to your selected timeline</div>
              <div class="step">You'll receive regular updates throughout the process</div>
            </div>

            <p><strong>Order ID:</strong> #${orderId}</p>

            <p style="margin-top: 30px;">If you have any questions or need to update your information, please don't hesitate to contact us.</p>

            <center>
              <a href="mailto:${process.env.ADMIN_EMAIL}" class="button">Contact Us</a>
            </center>
          </div>

          <div class="footer">
            <p><strong>KinetiCoders</strong> - Digital Designs in Motion</p>
            <p>${process.env.ADMIN_EMAIL}</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const transporter = createTransporter();
    await transporter.sendMail(mailOptions);
    console.log(`✅ Intake form confirmation sent to ${email}`);
    return { success: true };
  } catch (error) {
    console.error("❌ Error sending intake form confirmation:", error);
    return { success: false, error: error.message };
  }
};

// Send detailed intake form to admin
export const sendIntakeFormAdminNotification = async (orderData, leadData, intakeData) => {
  const { orderId, programName } = orderData;
  const { name, email, phone } = leadData;

  // Format intake data for email
  const formatArray = (arr) => arr && arr.length > 0 ? arr.join(', ') : 'Not specified';
  const formatValue = (val) => val || 'Not specified';

  const mailOptions = {
    from: `"KinetiCoders System" <${process.env.EMAIL_FROM}>`,
    to: process.env.ADMIN_EMAIL,
    replyTo: email,
    subject: `📋 Intake Form Submitted - ${name} - Order #${orderId}`,
    // Anti-spam headers
    headers: {
      'X-Priority': '1',
      'X-MSMail-Priority': 'High',
      'Importance': 'high',
      'X-Mailer': 'KinetiCoders Notification System',
      'X-Application': 'KinetiCoders',
      'Message-ID': `<intake-admin-${orderId}-${Date.now()}@kineticoders.com>`,
    },
    text: `
NEW INTAKE FORM SUBMITTED!

ORDER INFORMATION
-----------------
Order ID: #${orderId}
Package: ${programName}
Customer: ${name}
Email: ${email}
Phone: ${phone}

================================================================================
SECTION 1: WEBSITE FOUNDATION
================================================================================
Website Type: ${formatValue(intakeData.websiteType)} ${intakeData.websiteTypeOther ? `(${intakeData.websiteTypeOther})` : ''}
Primary Goals: ${formatArray(intakeData.primaryGoal)}
Has Domain: ${formatValue(intakeData.hasDomain)}
Domain Name: ${formatValue(intakeData.domainName)}
Has Hosting: ${formatValue(intakeData.hasHosting)}
Hosting Details: ${formatValue(intakeData.hostingDetails)}

================================================================================
SECTION 2: BRANDING & STYLE
================================================================================
Existing Brand: ${formatValue(intakeData.hasExistingBrand)}
Logo: ${formatValue(intakeData.logo)}
Brand Colors: ${formatValue(intakeData.brandColors)}
Website Style: ${formatArray(intakeData.websiteStyle)}
Inspiration URLs:
  1. ${formatValue(intakeData.inspirationUrl1)}
  2. ${formatValue(intakeData.inspirationUrl2)}
  3. ${formatValue(intakeData.inspirationUrl3)}

================================================================================
SECTION 3: CONTENT
================================================================================
Has Content: ${formatValue(intakeData.hasContent)}
Content Details: ${formatValue(intakeData.contentDetails)}
Pages Needed: ${formatArray(intakeData.pagesNeeded)} ${intakeData.pagesOther ? `(${intakeData.pagesOther})` : ''}
Business Description:
${formatValue(intakeData.businessDescription)}

================================================================================
SECTION 4: FEATURES & FUNCTIONALITY
================================================================================
Features: ${formatArray(intakeData.features)} ${intakeData.featuresOther ? `(${intakeData.featuresOther})` : ''}
Payment Processor: ${formatValue(intakeData.paymentProcessor)}
Integrations: ${formatArray(intakeData.integrations)} ${intakeData.integrationsOther ? `(${intakeData.integrationsOther})` : ''}

================================================================================
SECTION 5: TIMELINE & DELIVERY
================================================================================
Desired Timeline: ${formatValue(intakeData.desiredTimeline)}
Hard Deadline: ${formatValue(intakeData.hardDeadline)}
Deadline Date: ${formatValue(intakeData.deadlineDate)}

================================================================================
SECTION 6: ACCESS & APPROVAL
================================================================================
Approval Person: ${formatValue(intakeData.approvalPerson)}
Approval Name: ${formatValue(intakeData.approvalName)}
Approval Email: ${formatValue(intakeData.approvalEmail)}
Communication Method: ${formatValue(intakeData.communicationMethod)}

================================================================================
ADDITIONAL NOTES
================================================================================
${formatValue(intakeData.additionalNotes)}

---
This is an automated notification from KinetiCoders.com
    `,
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <title>Intake Form Submitted - KinetiCoders Admin</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f3f4f6; }
          .container { max-width: 800px; margin: 0 auto; padding: 20px; background-color: #f3f4f6; }
          .header { background: #1f2937; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #ffffff; padding: 20px; border: 1px solid #e5e7eb; }
          .section { background: #f9fafb; padding: 15px; margin: 15px 0; border-radius: 4px; border-left: 4px solid #1f2937; }
          .section h3 { margin-top: 0; color: #1f2937; }
          .field { margin: 8px 0; }
          .label { font-weight: bold; color: #4b5563; }
          .value { color: #1f2937; }
          .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📋 New Intake Form Submitted!</h1>
            <p><strong>Order #${orderId}</strong> - ${programName}</p>
          </div>

          <div class="content">
            <div class="section">
              <h3>Customer Information</h3>
              <div class="field"><span class="label">Name:</span> <span class="value">${name}</span></div>
              <div class="field"><span class="label">Email:</span> <span class="value"><a href="mailto:${email}">${email}</a></span></div>
              <div class="field"><span class="label">Phone:</span> <span class="value">${phone}</span></div>
            </div>

            <div class="section">
              <h3>🔹 SECTION 1: Website Foundation</h3>
              <div class="field"><span class="label">Website Type:</span> <span class="value">${formatValue(intakeData.websiteType)} ${intakeData.websiteTypeOther ? `(${intakeData.websiteTypeOther})` : ''}</span></div>
              <div class="field"><span class="label">Primary Goals:</span> <span class="value">${formatArray(intakeData.primaryGoal)}</span></div>
              <div class="field"><span class="label">Has Domain:</span> <span class="value">${formatValue(intakeData.hasDomain)}</span></div>
              <div class="field"><span class="label">Domain Name:</span> <span class="value">${formatValue(intakeData.domainName)}</span></div>
              <div class="field"><span class="label">Has Hosting:</span> <span class="value">${formatValue(intakeData.hasHosting)}</span></div>
              <div class="field"><span class="label">Hosting Details:</span> <span class="value">${formatValue(intakeData.hostingDetails)}</span></div>
            </div>

            <div class="section">
              <h3>🔹 SECTION 2: Branding & Style</h3>
              <div class="field"><span class="label">Existing Brand:</span> <span class="value">${formatValue(intakeData.hasExistingBrand)}</span></div>
              <div class="field"><span class="label">Logo:</span> <span class="value">${formatValue(intakeData.logo)}</span></div>
              <div class="field"><span class="label">Brand Colors:</span> <span class="value">${formatValue(intakeData.brandColors)}</span></div>
              <div class="field"><span class="label">Website Style:</span> <span class="value">${formatArray(intakeData.websiteStyle)}</span></div>
              <div class="field"><span class="label">Inspiration URL 1:</span> <span class="value">${formatValue(intakeData.inspirationUrl1)}</span></div>
              <div class="field"><span class="label">Inspiration URL 2:</span> <span class="value">${formatValue(intakeData.inspirationUrl2)}</span></div>
              <div class="field"><span class="label">Inspiration URL 3:</span> <span class="value">${formatValue(intakeData.inspirationUrl3)}</span></div>
            </div>

            <div class="section">
              <h3>🔹 SECTION 3: Content</h3>
              <div class="field"><span class="label">Has Content:</span> <span class="value">${formatValue(intakeData.hasContent)}</span></div>
              <div class="field"><span class="label">Content Details:</span> <span class="value">${formatValue(intakeData.contentDetails)}</span></div>
              <div class="field"><span class="label">Pages Needed:</span> <span class="value">${formatArray(intakeData.pagesNeeded)} ${intakeData.pagesOther ? `(${intakeData.pagesOther})` : ''}</span></div>
              <div class="field"><span class="label">Business Description:</span> <div class="value" style="margin-top: 5px; padding: 10px; background: white; border-radius: 4px;">${formatValue(intakeData.businessDescription)}</div></div>
            </div>

            <div class="section">
              <h3>🔹 SECTION 4: Features & Functionality</h3>
              <div class="field"><span class="label">Features:</span> <span class="value">${formatArray(intakeData.features)} ${intakeData.featuresOther ? `(${intakeData.featuresOther})` : ''}</span></div>
              <div class="field"><span class="label">Payment Processor:</span> <span class="value">${formatValue(intakeData.paymentProcessor)}</span></div>
              <div class="field"><span class="label">Integrations:</span> <span class="value">${formatArray(intakeData.integrations)} ${intakeData.integrationsOther ? `(${intakeData.integrationsOther})` : ''}</span></div>
            </div>

            <div class="section">
              <h3>🔹 SECTION 5: Timeline & Delivery</h3>
              <div class="field"><span class="label">Desired Timeline:</span> <span class="value">${formatValue(intakeData.desiredTimeline)}</span></div>
              <div class="field"><span class="label">Hard Deadline:</span> <span class="value">${formatValue(intakeData.hardDeadline)}</span></div>
              <div class="field"><span class="label">Deadline Date:</span> <span class="value">${formatValue(intakeData.deadlineDate)}</span></div>
            </div>

            <div class="section">
              <h3>🔹 SECTION 6: Access & Approval</h3>
              <div class="field"><span class="label">Approval Person:</span> <span class="value">${formatValue(intakeData.approvalPerson)}</span></div>
              <div class="field"><span class="label">Approval Name:</span> <span class="value">${formatValue(intakeData.approvalName)}</span></div>
              <div class="field"><span class="label">Approval Email:</span> <span class="value">${formatValue(intakeData.approvalEmail)}</span></div>
              <div class="field"><span class="label">Communication Method:</span> <span class="value">${formatValue(intakeData.communicationMethod)}</span></div>
            </div>

            ${intakeData.additionalNotes ? `
            <div class="section">
              <h3>📝 Additional Notes</h3>
              <div style="padding: 10px; background: white; border-radius: 4px;">
                ${formatValue(intakeData.additionalNotes)}
              </div>
            </div>
            ` : ''}
          </div>

          <div class="footer">
            <p>This is an automated notification from KinetiCoders.com</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    const transporter = createTransporter();
    await transporter.sendMail(mailOptions);
    console.log(`✅ Detailed intake form sent to admin for order ${orderId}`);
    return { success: true };
  } catch (error) {
    console.error("❌ Error sending intake form to admin:", error);
    return { success: false, error: error.message };
  }
};

export default {
  sendCustomerConfirmation,
  sendAdminNotification,
  sendLeadNotification,
  sendIntakeFormCustomerConfirmation,
  sendIntakeFormAdminNotification,
};
