import React, { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Button from "@/components/common/Button";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

/**
 * IntakeFormPage (Shown AFTER Payment)
 * Comprehensive website build questionnaire
 */
const IntakeFormPage = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leadData, setLeadData] = useState(null);
  const [orderData, setOrderData] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    // Section 1: Website Foundation
    websiteType: "",
    websiteTypeOther: "",
    primaryGoal: [],
    hasDomain: "",
    domainName: "",
    hasHosting: "",
    hostingDetails: "",

    // Section 2: Branding & Style
    hasExistingBrand: "",
    logo: null,
    brandColors: "",
    websiteStyle: [],
    inspirationUrl1: "",
    inspirationUrl2: "",
    inspirationUrl3: "",

    // Section 3: Content
    hasContent: "",
    contentDetails: "",
    pagesNeeded: [],
    pagesOther: "",
    businessDescription: "",

    // Section 4: Features & Functionality
    features: [],
    featuresOther: "",
    paymentProcessor: "",
    integrations: [],
    integrationsOther: "",

    // Section 5: Timeline & Delivery
    desiredTimeline: "",
    hardDeadline: "",
    deadlineDate: "",

    // Section 6: Access & Approval
    approvalPerson: "",
    approvalName: "",
    approvalEmail: "",
    communicationMethod: "",

    // Section 7: Additional Info
    additionalNotes: "",
    confirmAccurate: false,
    confirmRevisions: false,
    confirmTimeline: false,
  });

  useEffect(() => {
    // Check if user has completed payment
    const orderId = sessionStorage.getItem("orderId");
    const storedLeadData = sessionStorage.getItem("leadData");
    const storedOrderData = sessionStorage.getItem("orderData");

    if (!orderId) {
      // Redirect to home if no order found
      navigate("/");
      return;
    }

    if (storedLeadData) setLeadData(JSON.parse(storedLeadData));
    if (storedOrderData) setOrderData(JSON.parse(storedOrderData));

    // Check if intake form already submitted
    const intakeSubmitted = sessionStorage.getItem("intakeFormSubmitted");
    if (intakeSubmitted === "true") {
      navigate("/congratulations");
    }
  }, [navigate]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (field, value) => {
    setFormData((prev) => {
      const currentValues = prev[field] || [];
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value];
      return { ...prev, [field]: newValues };
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // For now, just store the file name
      // In production, you'd upload to S3 or similar
      handleInputChange("logo", file.name);
    }
  };

  const validateForm = () => {
    // Check required fields
    if (!formData.websiteType) {
      toast.error("Please select a website type");
      return false;
    }
    if (!formData.primaryGoal.length) {
      toast.error("Please select at least one primary goal");
      return false;
    }
    if (!formData.hasDomain) {
      toast.error("Please indicate if you have a domain name");
      return false;
    }
    if (!formData.hasHosting) {
      toast.error("Please indicate if you have hosting");
      return false;
    }
    if (!formData.hasExistingBrand) {
      toast.error("Please indicate if you have an existing brand");
      return false;
    }
    if (!formData.hasContent) {
      toast.error("Please indicate if you have website content");
      return false;
    }
    if (!formData.pagesNeeded.length) {
      toast.error("Please select at least one page needed");
      return false;
    }
    if (!formData.businessDescription.trim()) {
      toast.error("Please provide a business description");
      return false;
    }
    if (!formData.desiredTimeline) {
      toast.error("Please select your desired timeline");
      return false;
    }
    if (!formData.approvalPerson) {
      toast.error("Please indicate who will provide approvals");
      return false;
    }
    if (!formData.communicationMethod) {
      toast.error("Please select a communication method");
      return false;
    }
    if (!formData.confirmAccurate || !formData.confirmRevisions || !formData.confirmTimeline) {
      toast.error("Please confirm all statements to proceed");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Get orderId from session
      const orderId = sessionStorage.getItem("orderId");

      // Submit intake form to backend
      const response = await fetch(`${import.meta.env.VITE_API_URL}/intake`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
          ...formData,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit intake form");
      }

      // Mark intake form as submitted
      sessionStorage.setItem("intakeFormSubmitted", "true");

      toast.success("Thank you! Your intake form has been submitted.");

      // Navigate to congratulations page
      setTimeout(() => {
        navigate("/congratulations");
      }, 1000);
    } catch (error) {
      console.error("Intake form submission error:", error);
      toast.error("Failed to submit form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="py-8 md:py-12 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 mb-8 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Welcome, {leadData?.name?.split(" ")[0]}! 🎉
            </h1>
            <p className="text-lg text-gray-200">
              Let's gather all the details we need to build your perfect website
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* SECTION 1: WEBSITE FOUNDATION */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🔹 Website Foundation
              </h2>

              {/* Website Type */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  What type of website are we building? *
                </label>
                <select
                  value={formData.websiteType}
                  onChange={(e) => handleInputChange("websiteType", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent outline-none"
                  required
                >
                  <option value="">Select type...</option>
                  <option value="business">Business</option>
                  <option value="personal">Personal / Brand</option>
                  <option value="ecommerce">Online Store</option>
                  <option value="service">Service / Booking</option>
                  <option value="landing">Landing Page / Funnel</option>
                  <option value="other">Other</option>
                </select>
                {formData.websiteType === "other" && (
                  <input
                    type="text"
                    placeholder="Please describe..."
                    value={formData.websiteTypeOther}
                    onChange={(e) => handleInputChange("websiteTypeOther", e.target.value)}
                    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  />
                )}
              </div>

              {/* Primary Goal */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  What is the primary goal of this website? * (Select all that apply)
                </label>
                <div className="space-y-2">
                  {["Get leads", "Book appointments", "Sell products/services", "Build credibility", "All of the above"].map((goal) => (
                    <label key={goal} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.primaryGoal.includes(goal)}
                        onChange={() => handleCheckboxChange("primaryGoal", goal)}
                        className="w-4 h-4 text-gray-900 focus:ring-gray-500 rounded"
                      />
                      <span className="ml-2 text-gray-700">{goal}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Domain Name */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Do you already own a domain name? *
                </label>
                <select
                  value={formData.hasDomain}
                  onChange={(e) => handleInputChange("hasDomain", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  required
                >
                  <option value="">Select...</option>
                  <option value="yes">Yes (I have a domain)</option>
                  <option value="no">No (Help me purchase one)</option>
                </select>
                {formData.hasDomain === "yes" && (
                  <input
                    type="text"
                    placeholder="Enter your domain (e.g., example.com)"
                    value={formData.domainName}
                    onChange={(e) => handleInputChange("domainName", e.target.value)}
                    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  />
                )}
              </div>

              {/* Hosting */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Do you already have hosting? *
                </label>
                <select
                  value={formData.hasHosting}
                  onChange={(e) => handleInputChange("hasHosting", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  required
                >
                  <option value="">Select...</option>
                  <option value="yes">Yes (I have hosting)</option>
                  <option value="no">No (Set this up for me)</option>
                </select>
                {formData.hasHosting === "yes" && (
                  <textarea
                    placeholder="Provide hosting details or login info"
                    value={formData.hostingDetails}
                    onChange={(e) => handleInputChange("hostingDetails", e.target.value)}
                    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                    rows="2"
                  />
                )}
              </div>
            </div>

            {/* SECTION 2: BRANDING & STYLE */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🔹 Branding & Style
              </h2>

              {/* Existing Brand */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Do you have an existing brand? *
                </label>
                <select
                  value={formData.hasExistingBrand}
                  onChange={(e) => handleInputChange("hasExistingBrand", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  required
                >
                  <option value="">Select...</option>
                  <option value="yes">Yes</option>
                  <option value="no">No (Create one for me)</option>
                </select>
              </div>

              {/* Logo Upload */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Upload your logo (if available)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Accepted formats: PNG, JPG, SVG
                </p>
              </div>

              {/* Brand Colors */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Brand colors (if known)
                </label>
                <input
                  type="text"
                  placeholder="e.g., Blue and white, or #FF5733"
                  value={formData.brandColors}
                  onChange={(e) => handleInputChange("brandColors", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Not sure? Type "choose for me"
                </p>
              </div>

              {/* Website Style */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Preferred website style (Select all that apply)
                </label>
                <div className="space-y-2">
                  {["Clean / Minimal", "Bold / Modern", "Luxury", "Corporate / Professional", "Creative", "Not sure — choose for me"].map((style) => (
                    <label key={style} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.websiteStyle.includes(style)}
                        onChange={() => handleCheckboxChange("websiteStyle", style)}
                        className="w-4 h-4 text-gray-900 focus:ring-gray-500 rounded"
                      />
                      <span className="ml-2 text-gray-700">{style}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Inspiration URLs */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Share up to 3 websites you like (for inspiration)
                </label>
                <input
                  type="url"
                  placeholder="Website 1 URL"
                  value={formData.inspirationUrl1}
                  onChange={(e) => handleInputChange("inspirationUrl1", e.target.value)}
                  className="w-full mb-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                />
                <input
                  type="url"
                  placeholder="Website 2 URL (optional)"
                  value={formData.inspirationUrl2}
                  onChange={(e) => handleInputChange("inspirationUrl2", e.target.value)}
                  className="w-full mb-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                />
                <input
                  type="url"
                  placeholder="Website 3 URL (optional)"
                  value={formData.inspirationUrl3}
                  onChange={(e) => handleInputChange("inspirationUrl3", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                />
              </div>
            </div>

            {/* SECTION 3: CONTENT */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🔹 Content
              </h2>

              {/* Has Content */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Do you already have website content (text)? *
                </label>
                <select
                  value={formData.hasContent}
                  onChange={(e) => handleInputChange("hasContent", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  required
                >
                  <option value="">Select...</option>
                  <option value="yes">Yes (I have content ready)</option>
                  <option value="no">No (Write content for me)</option>
                </select>
                {formData.hasContent === "yes" && (
                  <textarea
                    placeholder="Upload or paste your content here..."
                    value={formData.contentDetails}
                    onChange={(e) => handleInputChange("contentDetails", e.target.value)}
                    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                    rows="4"
                  />
                )}
              </div>

              {/* Pages Needed */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Pages needed * (Select all that apply)
                </label>
                <div className="grid md:grid-cols-2 gap-2">
                  {["Home", "About", "Services", "Pricing", "Contact", "Blog", "FAQ"].map((page) => (
                    <label key={page} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.pagesNeeded.includes(page)}
                        onChange={() => handleCheckboxChange("pagesNeeded", page)}
                        className="w-4 h-4 text-gray-900 focus:ring-gray-500 rounded"
                      />
                      <span className="ml-2 text-gray-700">{page}</span>
                    </label>
                  ))}
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.pagesNeeded.includes("Other")}
                      onChange={() => handleCheckboxChange("pagesNeeded", "Other")}
                      className="w-4 h-4 text-gray-900 focus:ring-gray-500 rounded"
                    />
                    <span className="ml-2 text-gray-700">Other</span>
                  </label>
                </div>
                {formData.pagesNeeded.includes("Other") && (
                  <input
                    type="text"
                    placeholder="Specify other pages..."
                    value={formData.pagesOther}
                    onChange={(e) => handleInputChange("pagesOther", e.target.value)}
                    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  />
                )}
              </div>

              {/* Business Description */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Business description (short paragraph) *
                </label>
                <textarea
                  placeholder="Tell us about your business, what you do, and who you serve..."
                  value={formData.businessDescription}
                  onChange={(e) => handleInputChange("businessDescription", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  rows="4"
                  required
                />
              </div>
            </div>

            {/* SECTION 4: FEATURES & FUNCTIONALITY */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🔹 Features & Functionality
              </h2>

              {/* Features */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  What features should your website include? (Select all that apply)
                </label>
                <div className="grid md:grid-cols-2 gap-2">
                  {["Contact form", "Online booking", "Online payments", "E-commerce", "Email automation", "CRM / Lead tracking", "Member login", "Blog"].map((feature) => (
                    <label key={feature} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.features.includes(feature)}
                        onChange={() => handleCheckboxChange("features", feature)}
                        className="w-4 h-4 text-gray-900 focus:ring-gray-500 rounded"
                      />
                      <span className="ml-2 text-gray-700">{feature}</span>
                    </label>
                  ))}
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.features.includes("Other")}
                      onChange={() => handleCheckboxChange("features", "Other")}
                      className="w-4 h-4 text-gray-900 focus:ring-gray-500 rounded"
                    />
                    <span className="ml-2 text-gray-700">Other</span>
                  </label>
                </div>
                {formData.features.includes("Other") && (
                  <input
                    type="text"
                    placeholder="Specify other features..."
                    value={formData.featuresOther}
                    onChange={(e) => handleInputChange("featuresOther", e.target.value)}
                    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  />
                )}
              </div>

              {/* Payment Processor */}
              {formData.features.includes("Online payments") && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Payment processor (if applicable)
                  </label>
                  <select
                    value={formData.paymentProcessor}
                    onChange={(e) => handleInputChange("paymentProcessor", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  >
                    <option value="">Select...</option>
                    <option value="stripe">Stripe</option>
                    <option value="paypal">PayPal</option>
                    <option value="square">Square</option>
                    <option value="notsure">Not sure</option>
                  </select>
                </div>
              )}

              {/* Integrations */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Do you need integrations? (Select all that apply)
                </label>
                <div className="grid md:grid-cols-2 gap-2">
                  {["Calendly", "Stripe", "Mailchimp", "SMS / Email automation"].map((integration) => (
                    <label key={integration} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.integrations.includes(integration)}
                        onChange={() => handleCheckboxChange("integrations", integration)}
                        className="w-4 h-4 text-gray-900 focus:ring-gray-500 rounded"
                      />
                      <span className="ml-2 text-gray-700">{integration}</span>
                    </label>
                  ))}
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.integrations.includes("Other")}
                      onChange={() => handleCheckboxChange("integrations", "Other")}
                      className="w-4 h-4 text-gray-900 focus:ring-gray-500 rounded"
                    />
                    <span className="ml-2 text-gray-700">Other</span>
                  </label>
                </div>
                {formData.integrations.includes("Other") && (
                  <input
                    type="text"
                    placeholder="Specify other integrations..."
                    value={formData.integrationsOther}
                    onChange={(e) => handleInputChange("integrationsOther", e.target.value)}
                    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  />
                )}
              </div>
            </div>

            {/* SECTION 5: TIMELINE & DELIVERY */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🔹 Timeline & Delivery
              </h2>

              {/* Desired Timeline */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  How quickly do you want the website completed? *
                </label>
                <select
                  value={formData.desiredTimeline}
                  onChange={(e) => handleInputChange("desiredTimeline", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  required
                >
                  <option value="">Select timeline...</option>
                  <option value="asap">ASAP (Priority Build)</option>
                  <option value="7days">7 Days</option>
                  <option value="14days">14 Days</option>
                  <option value="norush">No Rush</option>
                </select>
              </div>

              {/* Hard Deadline */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Is this a hard deadline?
                </label>
                <select
                  value={formData.hardDeadline}
                  onChange={(e) => handleInputChange("hardDeadline", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                >
                  <option value="">Select...</option>
                  <option value="yes">Yes (I have a specific date)</option>
                  <option value="no">No</option>
                </select>
                {formData.hardDeadline === "yes" && (
                  <input
                    type="date"
                    value={formData.deadlineDate}
                    onChange={(e) => handleInputChange("deadlineDate", e.target.value)}
                    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  />
                )}
              </div>
            </div>

            {/* SECTION 6: ACCESS & APPROVAL */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🔹 Access & Approval
              </h2>

              {/* Approval Person */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Who will provide approvals? *
                </label>
                <select
                  value={formData.approvalPerson}
                  onChange={(e) => handleInputChange("approvalPerson", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  required
                >
                  <option value="">Select...</option>
                  <option value="me">Me</option>
                  <option value="someone-else">Someone else</option>
                </select>
                {formData.approvalPerson === "someone-else" && (
                  <div className="mt-2 space-y-2">
                    <input
                      type="text"
                      placeholder="Their name"
                      value={formData.approvalName}
                      onChange={(e) => handleInputChange("approvalName", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                    />
                    <input
                      type="email"
                      placeholder="Their email"
                      value={formData.approvalEmail}
                      onChange={(e) => handleInputChange("approvalEmail", e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                    />
                  </div>
                )}
              </div>

              {/* Communication Method */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Preferred method of communication *
                </label>
                <select
                  value={formData.communicationMethod}
                  onChange={(e) => handleInputChange("communicationMethod", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  required
                >
                  <option value="">Select...</option>
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                  <option value="portal">Portal only</option>
                </select>
              </div>

              {/* Additional Notes */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Any additional instructions or notes?
                </label>
                <textarea
                  placeholder="Share any specific requirements, preferences, or concerns..."
                  value={formData.additionalNotes}
                  onChange={(e) => handleInputChange("additionalNotes", e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500"
                  rows="4"
                />
              </div>
            </div>

            {/* SECTION 7: LEGAL & FINAL CONFIRMATION */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                🔹 Final Confirmation
              </h2>

              <div className="space-y-4">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    checked={formData.confirmAccurate}
                    onChange={(e) => handleInputChange("confirmAccurate", e.target.checked)}
                    className="w-5 h-5 mt-0.5 text-gray-900 focus:ring-gray-500 rounded"
                    required
                  />
                  <span className="ml-3 text-gray-700">
                    I confirm all information provided is accurate *
                  </span>
                </label>

                <label className="flex items-start">
                  <input
                    type="checkbox"
                    checked={formData.confirmRevisions}
                    onChange={(e) => handleInputChange("confirmRevisions", e.target.checked)}
                    className="w-5 h-5 mt-0.5 text-gray-900 focus:ring-gray-500 rounded"
                    required
                  />
                  <span className="ml-3 text-gray-700">
                    I understand revisions are limited based on my package *
                  </span>
                </label>

                <label className="flex items-start">
                  <input
                    type="checkbox"
                    checked={formData.confirmTimeline}
                    onChange={(e) => handleInputChange("confirmTimeline", e.target.checked)}
                    className="w-5 h-5 mt-0.5 text-gray-900 focus:ring-gray-500 rounded"
                    required
                  />
                  <span className="ml-3 text-gray-700">
                    I understand build timelines begin once all info is submitted *
                  </span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to Start Building?
              </h3>
              <p className="text-gray-200 mb-6">
                Once you submit, our team will begin working on your website
              </p>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={isSubmitting}
                disabled={isSubmitting}
                className="bg-white text-gray-900 hover:bg-gray-100"
              >
                {isSubmitting ? "Submitting..." : "SUBMIT INTAKE FORM"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default IntakeFormPage;
