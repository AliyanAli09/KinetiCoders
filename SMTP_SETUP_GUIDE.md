# 📧 SMTP Email Setup Guide for KinetiCoders

Simple guide to set up free email sending using SMTP (No SendGrid required!)

---

## 🎯 Why SMTP Instead of SendGrid?

✅ **FREE** - No API costs or monthly fees
✅ **SIMPLE** - Just use your Gmail or Outlook account
✅ **NO VERIFICATION** - No domain or sender verification needed
✅ **INSTANT** - Works immediately after setup

---

## 📬 Option 1: Gmail (Recommended)

### Step 1: Enable 2-Step Verification

1. Go to your Google Account: https://myaccount.google.com/security
2. Under "Signing in to Google", click **2-Step Verification**
3. Follow the steps to turn it on (you'll need your phone)

### Step 2: Generate App Password

1. Go to: https://myaccount.google.com/apppasswords
   - Or search "App passwords" in your Google Account settings
2. Under "Select app", choose **Mail**
3. Under "Select device", choose **Other (Custom name)**
4. Type "KinetiCoders" and click **Generate**
5. **COPY the 16-digit password** (it looks like: `abcd efgh ijkl mnop`)

### Step 3: Configure .env File

In your `/server/.env` file:

```env
# SMTP Configuration (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=abcdefghijklmnop    # Your 16-digit app password (no spaces)

# Email addresses
EMAIL_FROM=your-email@gmail.com
ADMIN_EMAIL=your-email@gmail.com
```

**Important:**
- Use the **16-digit app password**, NOT your regular Gmail password
- Remove all spaces from the app password
- The `EMAIL_FROM` should be the same as `SMTP_USER`

---

## 📧 Option 2: Outlook/Hotmail

### Step 1: Use Your Outlook Account

No app password needed! Just use your regular Outlook credentials.

### Step 2: Configure .env File

In your `/server/.env` file:

```env
# SMTP Configuration (Outlook)
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-regular-password

# Email addresses
EMAIL_FROM=your-email@outlook.com
ADMIN_EMAIL=your-email@outlook.com
```

---

## 🏢 Option 3: Custom Domain Email

If you have email hosting (cPanel, Plesk, etc.):

```env
# SMTP Configuration (Custom)
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=info@kineticoders.com
SMTP_PASS=your-email-password

# Email addresses
EMAIL_FROM=info@kineticoders.com
ADMIN_EMAIL=admin@kineticoders.com
```

Get SMTP settings from your hosting provider:
- **GoDaddy:** https://www.godaddy.com/help/server-and-port-settings-for-email-hosting-servers-9405
- **Bluehost:** Check cPanel > Email Accounts
- **Namecheap:** https://www.namecheap.com/support/knowledgebase/article.aspx/1090/2175/how-to-set-up-an-email-address

---

## 🔧 Update Email Service Import

The project now has TWO email service files:

1. `emailService.js` - Uses SendGrid (old)
2. `emailServiceSMTP.js` - Uses SMTP (new)

### Update Controllers to Use SMTP

Find and replace in these files:
- `/server/src/controllers/leadController.js`
- `/server/src/controllers/paymentController.js`

**Change this:**
```javascript
import { sendLeadNotification } from "../services/emailService.js";
```

**To this:**
```javascript
import { sendLeadNotification } from "../services/emailServiceSMTP.js";
```

**Change this:**
```javascript
import { sendCustomerConfirmation, sendAdminNotification } from "../services/emailService.js";
```

**To this:**
```javascript
import { sendCustomerConfirmation, sendAdminNotification } from "../services/emailServiceSMTP.js";
```

---

## ✅ Testing Your SMTP Setup

### 1. Start the Server

```bash
cd server
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
✅ Server running on port 5000
```

If you see SMTP errors, check your credentials.

### 2. Test Lead Capture

1. Go to http://localhost:3000
2. Fill out the lead form
3. Check the email inbox you set as `ADMIN_EMAIL`
4. You should receive: "New Lead: [Name]"

### 3. Test Order Confirmation

1. Complete a test order (use Stripe test card: `4242 4242 4242 4242`)
2. Check both inboxes:
   - **Customer email:** Should receive "Welcome to KinetiCoders!"
   - **Admin email:** Should receive "New Order: [Package Name]"

---

## 🐛 Troubleshooting

### Error: "Invalid login"

**Gmail:**
- ✅ Make sure 2-Step Verification is enabled
- ✅ Use the 16-digit app password, not your Gmail password
- ✅ Remove all spaces from the app password

**Outlook:**
- ✅ Try using your regular password first
- ✅ If it fails, you may need to enable "Less secure app access"

### Error: "Connection timeout"

- ✅ Check your internet connection
- ✅ Try changing `SMTP_PORT` to `465` and `SMTP_SECURE=true`
- ✅ Check if your firewall is blocking port 587

### Emails not arriving

- ✅ Check spam/junk folder
- ✅ Verify `EMAIL_FROM` matches `SMTP_USER`
- ✅ Check server console for error messages
- ✅ Look at MongoDB EmailLog collection for status

### Gmail "Less secure app" warning

- ✅ Use App Passwords instead (see Option 1 above)
- ✅ Never enable "Less secure app access" - it's deprecated

---

## 📊 Email Sending Limits

### Free Tier Limits:

| Provider | Daily Limit | Notes |
|----------|-------------|-------|
| **Gmail** | 500 emails/day | 100 emails/hour |
| **Outlook** | 300 emails/day | 100 recipients per email |
| **Custom Domain** | Varies | Check with your hosting provider |

**For KinetiCoders:**
- You'll send 2-3 emails per order (customer + admin)
- 500/day limit = ~166 orders per day
- More than enough for starting out!

---

## 🎨 Customizing Email Templates

Email templates are in `/server/src/services/emailServiceSMTP.js`

You can customize:
- Email subject lines
- HTML design (colors, layout)
- Text content
- Footer links
- Logo/images

---

## 🔒 Security Best Practices

1. **Never commit .env file to Git**
   - It's already in `.gitignore`

2. **Use App Passwords (Gmail)**
   - Never use your actual Gmail password

3. **Rotate passwords regularly**
   - Change your app password every few months

4. **Monitor your sent emails**
   - Check EmailLog collection in MongoDB
   - Review bounces and failures

---

## 📈 When to Upgrade

Consider upgrading to a dedicated email service when:
- Sending 500+ emails/day
- Need advanced analytics
- Want better deliverability
- Need transactional email features

**Recommended Services:**
- **SendGrid** - 100 emails/day free, then paid
- **Mailgun** - Pay as you go
- **Amazon SES** - $0.10 per 1,000 emails
- **Postmark** - Transactional email specialist

---

## 🚀 Quick Start Checklist

- [ ] Choose email provider (Gmail, Outlook, or Custom)
- [ ] Get SMTP credentials
- [ ] Update `/server/.env` with SMTP settings
- [ ] Update controller imports to use `emailServiceSMTP.js`
- [ ] Start the server (`npm run dev`)
- [ ] Test with a lead submission
- [ ] Test with a complete order
- [ ] Check both customer and admin inboxes
- [ ] Verify EmailLog in MongoDB

---

## ✨ Benefits of SMTP Setup

✅ No SendGrid account needed
✅ No API key management
✅ No sender verification process
✅ Works immediately
✅ 100% free for moderate usage
✅ Simple configuration
✅ Professional email delivery
✅ Spam protection included

---

**You're all set! Your KinetiCoders application can now send emails for free using SMTP.** 📧

For issues, check the server console logs for detailed error messages.
