# 🚀 KinetiCoders - Quick Start Guide

Get your KinetiCoders application running in **5 simple steps**!

---

## ✅ Step 1: Get Gmail App Password (2 minutes)

1. Go to: https://myaccount.google.com/apppasswords
2. Click "Select app" → Choose **Mail**
3. Click "Select device" → Choose **Other** → Type "KinetiCoders"
4. Click **Generate**
5. **COPY the 16-digit password** (example: `abcd efgh ijkl mnop`)
6. Remove spaces: `abcdefghijklmnop`

---

## ✅ Step 2: Get Stripe Test Keys (3 minutes)

1. Go to: https://dashboard.stripe.com/register (create free account)
2. Go to: https://dashboard.stripe.com/test/apikeys
3. Copy **Publishable key** (starts with `pk_test_`)
4. Copy **Secret key** (starts with `sk_test_`)
5. Go to: https://dashboard.stripe.com/test/webhooks
6. Click **Add endpoint**
7. URL: `http://localhost:5000/api/payments/webhook`
8. Events: Select `payment_intent.succeeded` and `payment_intent.payment_failed`
9. Copy **Signing secret** (starts with `whsec_`)

---

## ✅ Step 3: Create Environment Files (2 minutes)

### Server Environment File

Create `/server/.env` with:

```env
# SMTP (Gmail)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=abcdefghijklmnop

EMAIL_FROM=your-email@gmail.com
ADMIN_EMAIL=your-email@gmail.com

# Stripe (paste your keys from Step 2)
STRIPE_SECRET_KEY=sk_test_paste_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_paste_your_secret_here

# MongoDB (local)
MONGODB_URI=mongodb://localhost:27017/kineticoders

# URLs
FRONTEND_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
PORT=5000
```

### Client Environment File

Create `/client/.env` with:

```env
VITE_API_URL=http://localhost:5000
VITE_STRIPE_PUBLIC_KEY=pk_test_paste_your_key_here
```

---

## ✅ Step 4: Install MongoDB (5 minutes)

### Option A: Local MongoDB (Windows)
1. Download: https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB will start automatically

### Option B: MongoDB Atlas (Cloud - Free)
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Create free cluster
3. Create database user
4. Whitelist IP: `0.0.0.0/0` (for development)
5. Click **Connect** → **Connect your application**
6. Copy connection string
7. Update `/server/.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kineticoders
   ```

---

## ✅ Step 5: Run the Application (1 minute)

### Terminal 1 - Backend
```bash
cd server
npm install
npm run dev
```

**You should see:**
```
✅ MongoDB connected successfully
✅ Server running on port 5000
```

### Terminal 2 - Frontend
```bash
cd client
npm install
npm run dev
```

**You should see:**
```
VITE v7.1.7  ready in XXX ms
➜  Local:   http://localhost:3000/
```

---

## 🎉 You're Done!

Visit: **http://localhost:3000**

You should see:
- Black/gray gradient background
- "Get Your Professional Website" heading
- "Digital Designs in Motion" tagline
- Lead capture form

---

## 🧪 Test the Application

### Test 1: Lead Capture
1. Fill out the form with test data
2. Check your email (ADMIN_EMAIL)
3. You should receive: "New Lead: [Name]"

### Test 2: Complete Order
1. Select an industry
2. Select a city
3. Choose a package (Basic/Pro/Elite)
4. Click checkout
5. Use test card: `4242 4242 4242 4242`
6. Expiry: `12/25`, CVC: `123`, ZIP: `12345`
7. Submit payment

### Test 3: Check Emails
After order completes:
- **Customer email** should receive: "Welcome to KinetiCoders!"
- **Admin email** should receive: "New Order: [Package]"

---

## 🐛 Troubleshooting

### MongoDB Won't Connect
```bash
# Check if MongoDB is running (local)
mongod --version

# Or use MongoDB Atlas cloud instead (easier)
```

### Backend Won't Start
- ✅ Check `.env` file exists in `/server`
- ✅ Verify all environment variables are set
- ✅ Make sure SMTP_PASS has no spaces
- ✅ Check Stripe keys start with `sk_test_` and `pk_test_`

### Emails Not Sending
- ✅ Use Gmail app password, not regular password
- ✅ Check spam/junk folder
- ✅ Verify EMAIL_FROM matches SMTP_USER

### Payment Fails
- ✅ Use test card: `4242 4242 4242 4242`
- ✅ Check Stripe keys are TEST mode (not live)
- ✅ Verify both frontend and backend have correct keys

---

## 📚 Next Steps

Once everything works:

1. **Customize branding** - Update colors, logo, content
2. **Read documentation:**
   - `README.md` - Full project overview
   - `SETUP_GUIDE.md` - Detailed setup
   - `SMTP_SETUP_GUIDE.md` - Email configuration
   - `TRANSFORMATION_SUMMARY.md` - All changes made
3. **Test all package flows** - Basic, Pro, Elite
4. **Prepare for production** - Domain, hosting, live Stripe keys

---

## 📞 Need Help?

**Documentation:**
- SMTP_SETUP_GUIDE.md - Email help
- README.md - Complete documentation

**Common Issues:**
- MongoDB not running → Use Atlas instead
- Emails not sending → Check Gmail app password
- Stripe errors → Verify test keys

---

## ⏱️ Total Setup Time: ~15 minutes

1. Gmail App Password: 2 min
2. Stripe Keys: 3 min
3. Create .env files: 2 min
4. Install MongoDB: 5 min
5. Run app: 1 min
6. Test: 2 min

---

**That's it! Your KinetiCoders platform is ready to accept orders!** 🎉

**Business:** KinetiCoders - Digital Designs in Motion
**Packages:** Basic ($497) | Pro ($1,497) | Elite ($2,498)
**Email:** info@kineticoders.com
