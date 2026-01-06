import IntakeForm from '../models/IntakeForm.js';
import Order from '../models/Order.js';
import Lead from '../models/Lead.js';
import { body, validationResult } from 'express-validator';
import {
  sendIntakeFormCustomerConfirmation,
  sendIntakeFormAdminNotification,
} from '../services/emailServiceSMTP.js';

/**
 * Intake Form Controller
 * Handles website build intake questionnaire submissions
 */

// Validation rules for intake form
export const validateIntakeForm = [
  body('orderId').notEmpty().withMessage('Order ID is required'),
  body('websiteType').notEmpty().withMessage('Website type is required'),
  body('primaryGoal').isArray({ min: 1 }).withMessage('At least one primary goal is required'),
  body('hasDomain').notEmpty().withMessage('Domain information is required'),
  body('hasHosting').notEmpty().withMessage('Hosting information is required'),
  body('hasExistingBrand').notEmpty().withMessage('Brand information is required'),
  body('hasContent').notEmpty().withMessage('Content information is required'),
  body('pagesNeeded').isArray({ min: 1 }).withMessage('At least one page is required'),
  body('businessDescription').notEmpty().withMessage('Business description is required'),
  body('desiredTimeline').notEmpty().withMessage('Timeline is required'),
  body('approvalPerson').notEmpty().withMessage('Approval person is required'),
  body('communicationMethod').notEmpty().withMessage('Communication method is required'),
  body('confirmAccurate').equals('true').withMessage('Please confirm information is accurate'),
  body('confirmRevisions').equals('true').withMessage('Please confirm revision limits'),
  body('confirmTimeline').equals('true').withMessage('Please confirm timeline understanding'),
];

// Submit Intake Form
export const submitIntakeForm = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array(),
      });
    }

    const { orderId, ...intakeData } = req.body;

    // Check if order exists
    const order = await Order.findOne({ orderId });
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if intake form already exists for this order
    const existingIntake = await IntakeForm.findOne({ orderId });
    if (existingIntake) {
      // Update existing intake form
      Object.assign(existingIntake, intakeData);
      existingIntake.submittedAt = new Date();
      await existingIntake.save();

      console.log(`✅ Intake form updated for order ${orderId}`);

      return res.status(200).json({
        success: true,
        message: 'Intake form updated successfully',
        intakeForm: existingIntake,
      });
    }

    // Create new intake form
    const intakeForm = new IntakeForm({
      orderId,
      ...intakeData,
    });

    await intakeForm.save();

    // Update order with intake form status
    order.intakeFormSubmitted = true;
    order.intakeFormSubmittedAt = new Date();
    await order.save();

    console.log(`✅ Intake form submitted for order ${orderId}`);

    // Send email notifications
    try {
      // Get lead data for emails
      const lead = await Lead.findById(order.customerId);

      if (lead) {
        // Prepare order data for emails
        const orderEmailData = {
          orderId: order.orderId,
          programName: order.programName,
        };

        // Prepare lead data for emails
        const leadEmailData = {
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
        };

        // Send customer confirmation email
        await sendIntakeFormCustomerConfirmation(orderEmailData, leadEmailData);
        console.log(`📧 Intake form customer confirmation sent to ${lead.email}`);

        // Send detailed admin notification email
        await sendIntakeFormAdminNotification(orderEmailData, leadEmailData, intakeData);
        console.log(`📧 Intake form admin notification sent`);
      }
    } catch (emailError) {
      // Log error but don't fail the request if emails fail
      console.error('❌ Error sending intake form emails:', emailError);
    }

    res.status(201).json({
      success: true,
      message: 'Intake form submitted successfully',
      intakeForm,
    });
  } catch (error) {
    console.error('Error submitting intake form:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit intake form',
      error: error.message,
    });
  }
};

// Get Intake Form by Order ID
export const getIntakeForm = async (req, res) => {
  try {
    const { orderId } = req.params;

    const intakeForm = await IntakeForm.findOne({ orderId });

    if (!intakeForm) {
      return res.status(404).json({
        success: false,
        message: 'Intake form not found',
      });
    }

    res.status(200).json({
      success: true,
      intakeForm,
    });
  } catch (error) {
    console.error('Error retrieving intake form:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve intake form',
      error: error.message,
    });
  }
};

// Get All Intake Forms (Admin)
export const getAllIntakeForms = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const query = {};
    if (status) {
      query.status = status;
    }

    const intakeForms = await IntakeForm.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await IntakeForm.countDocuments(query);

    res.status(200).json({
      success: true,
      intakeForms,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count,
    });
  } catch (error) {
    console.error('Error retrieving intake forms:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve intake forms',
      error: error.message,
    });
  }
};

// Update Intake Form Status (Admin)
export const updateIntakeFormStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const validStatuses = ['submitted', 'reviewed', 'in-progress', 'completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
      });
    }

    const intakeForm = await IntakeForm.findOne({ orderId });

    if (!intakeForm) {
      return res.status(404).json({
        success: false,
        message: 'Intake form not found',
      });
    }

    intakeForm.status = status;
    await intakeForm.save();

    console.log(`✅ Intake form status updated for order ${orderId}: ${status}`);

    res.status(200).json({
      success: true,
      message: 'Status updated successfully',
      intakeForm,
    });
  } catch (error) {
    console.error('Error updating intake form status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update status',
      error: error.message,
    });
  }
};

export default {
  validateIntakeForm,
  submitIntakeForm,
  getIntakeForm,
  getAllIntakeForms,
  updateIntakeFormStatus,
};
