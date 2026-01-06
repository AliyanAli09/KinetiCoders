import mongoose from 'mongoose';

const intakeFormSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    // Section 1: Website Foundation
    websiteType: {
      type: String,
      required: true,
    },
    websiteTypeOther: String,
    primaryGoal: [String],
    hasDomain: String,
    domainName: String,
    hasHosting: String,
    hostingDetails: String,

    // Section 2: Branding & Style
    hasExistingBrand: String,
    logo: String,
    brandColors: String,
    websiteStyle: [String],
    inspirationUrl1: String,
    inspirationUrl2: String,
    inspirationUrl3: String,

    // Section 3: Content
    hasContent: String,
    contentDetails: String,
    pagesNeeded: [String],
    pagesOther: String,
    businessDescription: String,

    // Section 4: Features & Functionality
    features: [String],
    featuresOther: String,
    paymentProcessor: String,
    integrations: [String],
    integrationsOther: String,

    // Section 5: Timeline & Delivery
    desiredTimeline: String,
    hardDeadline: String,
    deadlineDate: Date,

    // Section 6: Access & Approval
    approvalPerson: String,
    approvalName: String,
    approvalEmail: String,
    communicationMethod: String,

    // Section 7: Additional Info
    additionalNotes: String,
    confirmAccurate: Boolean,
    confirmRevisions: Boolean,
    confirmTimeline: Boolean,

    // Status
    status: {
      type: String,
      enum: ['submitted', 'reviewed', 'in-progress', 'completed'],
      default: 'submitted',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const IntakeForm = mongoose.model('IntakeForm', intakeFormSchema);

export default IntakeForm;
