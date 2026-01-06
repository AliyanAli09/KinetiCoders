import express from 'express';
import {
  validateIntakeForm,
  submitIntakeForm,
  getIntakeForm,
  getAllIntakeForms,
  updateIntakeFormStatus,
} from '../controllers/intakeController.js';

const router = express.Router();

/**
 * Intake Form Routes
 */

// Submit intake form (POST /api/intake)
router.post('/', validateIntakeForm, submitIntakeForm);

// Get intake form by order ID (GET /api/intake/:orderId)
router.get('/:orderId', getIntakeForm);

// Get all intake forms - Admin (GET /api/intake)
router.get('/', getAllIntakeForms);

// Update intake form status - Admin (PATCH /api/intake/:orderId/status)
router.patch('/:orderId/status', updateIntakeFormStatus);

export default router;
