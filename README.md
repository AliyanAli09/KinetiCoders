# KinetiCoders - Digital Designs in Motion

A professional website design agency offering three-tier packages for businesses.

## 🚀 Business Overview

**KinetiCoders** specializes in creating stunning, modern websites for businesses of all sizes.

**Tagline:** Digital Designs in Motion
**Email:** info@kineticoders.com
**Brand Colors:** Black, White, Gray

---

## 📦 Package Offerings

### Basic Package - $497
Perfect for small service businesses and beginners who only need a simple professional site.

**Features:**
- 1-3 page website
- Clean, modern template-based design
- Mobile-friendly layout
- Contact form setup (goes to customer's email)
- Basic branding (colors + fonts)
- Stock photos included
- 1 round of revisions
- Domain + hosting connection
- Delivery in 10-14 days

---

### Pro Package - $1,497 ⭐ Most Popular
Best for clients who want a full online presence with custom features and professional details.

**Features:**
- Up to 7 pages
- Semi-custom design (more personalized than Basic)
- Custom branding (logo placement, fonts, color palette)
- Mobile + tablet optimization
- Contact form + booking form
- Social media integration
- Basic SEO setup (titles + descriptions)
- 2 rounds of revisions
- Domain + hosting connection
- Delivery in 7-10 days

---

### Elite Package - $2,498
For serious businesses that want the highest level of customization and support.

**Features:**
- Up to 12 pages
- Fully custom design (no template - built from scratch)
- Custom branding (logo included if needed)
- Mobile + tablet optimization
- Booking system, calendar, or appointment integration
- Payment integration (Stripe, PayPal, etc.)
- Advanced SEO setup
- Lead capture + automated email setup (simple funnel)
- Blog setup
- 3 rounds of revisions
- 30-day post-launch support
- Delivery in 5-7 days (prioritized service)

---

## 🏗️ Tech Stack

### Frontend (`/client`)
- **Framework:** React 19.1.1
- **Build Tool:** Vite 7.1.7
- **Styling:** Tailwind CSS 4.1.16
- **Form Handling:** React Hook Form 7.66.0 + Zod validation
- **Payments:** Stripe (@stripe/react-stripe-js)
- **HTTP Client:** Axios 1.13.1
- **State Management:** Zustand 5.0.8
- **Notifications:** React Hot Toast 2.6.0

### Backend (`/server`)
- **Runtime:** Node.js
- **Framework:** Express 5.1.0
- **Database:** MongoDB with Mongoose 8.19.2
- **Payment Processing:** Stripe 19.2.0
- **Email Service:** SendGrid (@sendgrid/mail 8.1.6)
- **Security:** Helmet 8.1.0, express-rate-limit 8.2.1
- **Validation:** express-validator 7.3.0
- **Scheduling:** node-cron 4.2.1

---

## 📂 Project Structure

```
KinetiCoders/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── common/       # Button, Input, Logo, Spinner
│   │   │   ├── forms/        # LeadCaptureForm, StripePaymentForm
│   │   │   └── layout/       # Header, Footer, Layout
│   │   ├── pages/            # Page components
│   │   │   ├── LandingPage.jsx        # Lead capture (Step 1)
│   │   │   ├── BlueprintPage.jsx      # Package selection (Step 2)
│   │   │   ├── CheckoutPage.jsx       # Payment (Step 3)
│   │   │   ├── CongratulationsPage.jsx # Confirmation (Step 4)
│   │   │   ├── TutorialPage.jsx       # Client dashboard
│   │   │   └── static/                # Terms, Privacy, FAQ, Contact
│   │   ├── services/         # API services
│   │   ├── constants/        # Industries, cities, programs
│   │   └── utils/            # Helper functions
│   └── package.json
│
├── server/                   # Express backend
│   ├── src/
│   │   ├── config/          # Database, Stripe config
│   │   ├── models/          # Mongoose schemas (Lead, Order, EmailLog)
│   │   ├── controllers/     # Route handlers
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic (Stripe, Email, AutoCharge)
│   │   ├── jobs/            # Cron jobs (payment automation)
│   │   └── server.js        # Main Express app
│   └── package.json
│
└── README.md
```

---

## 🚦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Stripe account
- SendGrid account

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd KinetiCoders
```

2. **Install dependencies**

Frontend:
```bash
cd client
npm install
```

Backend:
```bash
cd server
npm install
```

3. **Environment Variables**

Create `.env` file in the `/server` directory:

```env
# Server
NODE_ENV=development
PORT=5000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/kineticoders
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/kineticoders

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# SendGrid
SENDGRID_API_KEY=SG...
EMAIL_FROM=info@kineticoders.com
ADMIN_EMAIL=admin@kineticoders.com

# Frontend URL
FRONTEND_URL=http://localhost:3000

# CORS
CORS_ORIGIN=http://localhost:3000
```

Create `.env` file in the `/client` directory:

```env
VITE_API_URL=http://localhost:5000
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

4. **Run the application**

Frontend (runs on port 3000):
```bash
cd client
npm run dev
```

Backend (runs on port 5000):
```bash
cd server
npm run dev
```

---

## 🔄 Customer Journey

### 4-Step Funnel Flow:

1. **Landing Page (`/`)**
   - Lead capture form (Name, Email, Phone)
   - No credit card required
   - Black/gray gradient background

2. **Blueprint Page (`/blueprint`)**
   - Industry selection (25+ options)
   - City selection (50+ US cities)
   - Package selection (Basic/Pro/Elite)
   - Payment option (currently only one-time payments in this version)

3. **Checkout Page (`/checkout`)**
   - Order summary
   - Stripe payment form
   - One-time payment processing

4. **Congratulations Page (`/congratulations`)**
   - Confetti animation
   - Order confirmation
   - Next steps
   - Access to dashboard

---

## 💳 Payment Processing

- **Payment Gateway:** Stripe
- **Supported Plans:** One-time payments
- **Features:**
  - Secure payment processing
  - Payment intent creation
  - Webhook handling for payment confirmation
  - Email notifications on successful payment

---

## 📧 Email Automation

All emails are sent via SendGrid and logged in the database.

**Email Types:**
1. **Lead Capture Notification** - Sent to admin when new lead submits form
2. **Order Confirmation** - Sent to customer after successful payment
3. **Admin Order Notification** - Sent to admin when new order is placed

**Email Templates Include:**
- Professional HTML design
- Order details
- Customer information
- Next steps
- KinetiCoders branding

---

## 🗄️ Database Models

### Lead
- Customer contact information
- Lead source tracking
- Conversion status

### Order
- Order details and status
- Package selection
- Payment information
- Customer details (denormalized)
- Fulfillment tracking
- Access control (tutorial/dashboard)

### EmailLog
- Email delivery tracking
- Status monitoring
- Error logging

---

## 🔐 Security Features

- **Helmet** - Security headers
- **Rate Limiting** - 100 requests per 15 minutes
- **CORS** - Configurable origins
- **Input Validation** - express-validator on all endpoints
- **Stripe Webhook Verification** - Signature validation
- **Environment Variables** - Sensitive data protection

---

## 📊 API Endpoints

### Leads
- `POST /api/leads` - Create new lead

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:orderId` - Get order details
- `GET /api/orders` - List all orders (admin)
- `PATCH /api/orders/:orderId` - Update order

### Payments
- `POST /api/payments/create-intent` - Create Stripe payment intent
- `POST /api/payments/confirm` - Confirm payment and trigger emails
- `POST /api/payments/webhook` - Stripe webhook handler

### Health
- `GET /api/health` - Server health check

---

## 🎨 Customization

### Brand Colors
The application uses a black, white, and gray color scheme:
- Primary: Black (#000000)
- Secondary: Gray shades (#gray-800, #gray-600, etc.)
- Background: White (#FFFFFF)
- Accents: Gray gradients

### Logo
Located in `/client/src/components/common/Logo.jsx`
- Features a "K" icon with gradient background
- "KinetiCoders" text in bold

---

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the client: `npm run build`
2. Deploy the `/client/dist` folder
3. Set environment variables in hosting dashboard

### Backend (Render/Railway/Heroku)
1. Push to GitHub
2. Connect repository to hosting service
3. Set environment variables
4. Deploy

**render.yaml** is included for Render deployment.

---

## 📝 Development Scripts

### Client
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run lint     # Run ESLint
```

### Server
```bash
npm run dev      # Start with nodemon
npm start        # Start production server
```

---

## 🤝 Support

For questions or support:
- **Email:** info@kineticoders.com
- **Business Hours:** Monday - Friday, 9:00 AM - 6:00 PM EST

---

## 📜 License

© 2025 KinetiCoders. All rights reserved.

---

## 🎯 Future Enhancements

Potential features to consider:
- Split payment options (2 installments)
- Client dashboard for project tracking
- File upload for client assets
- Automated project timeline
- Portfolio showcase
- Blog system
- Client testimonials section
- Multi-language support

---

## 📞 Contact

**KinetiCoders**
Digital Designs in Motion

Email: info@kineticoders.com
Website: https://kineticoders.com
