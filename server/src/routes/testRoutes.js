import express from 'express';
import Order from '../models/Order.js';
import Lead from '../models/Lead.js';

const router = express.Router();

/**
 * Test Routes - FOR DEVELOPMENT ONLY
 * Remove in production
 */

// Test route to simulate successful payment
router.post('/simulate-payment', async (req, res) => {
  try {
    const { leadId, websiteType, timeline, program, programName, paymentPlan, amount } = req.body;

    // Verify lead exists
    const lead = await Lead.findById(leadId);
    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    // Generate test order ID
    const orderId = `TEST-${Date.now().toString(36).toUpperCase()}`;

    // Create order with payment completed
    const order = await Order.create({
      orderId,
      customerId: leadId,
      customerName: lead.name,
      customerEmail: lead.email,
      customerPhone: lead.phone,
      websiteType,
      timeline,
      program,
      programName,
      paymentPlan,
      amount,
      totalAmount: amount,
      paymentStatus: 'paid', // Mark as paid for testing
      fulfillmentStatus: 'in-progress',
      stripePaymentIntentId: `test_pi_${Date.now()}`,
      stripeCustomerId: `test_cus_${Date.now()}`,
      emailsSent: true, // Skip email sending
      ...(paymentPlan === 'split' && {
        firstPaymentAmount: amount,
        firstPaymentStatus: 'paid',
        firstPaymentDate: new Date(),
        secondPaymentAmount: amount,
        secondPaymentStatus: 'pending',
        secondPaymentDueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      }),
    });

    // Mark lead as converted
    await Lead.findByIdAndUpdate(leadId, {
      convertedToCustomer: true,
    });

    console.log(`✅ TEST ORDER CREATED: ${orderId}`);

    res.status(200).json({
      success: true,
      message: 'Payment simulated successfully',
      orderId: order.orderId,
      order,
    });
  } catch (error) {
    console.error('Error simulating payment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to simulate payment',
      error: error.message,
    });
  }
});

export default router;
