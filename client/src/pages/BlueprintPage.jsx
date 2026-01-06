import React, { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Button from "@/components/common/Button";
import { useNavigate } from "react-router-dom";
import { PROGRAMS } from "@/constants";


const BlueprintPage = () => {
  const navigate = useNavigate();
  const [selectedWebsiteType, setSelectedWebsiteType] = useState("");
  const [selectedTimeline, setSelectedTimeline] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedPaymentOption, setSelectedPaymentOption] = useState("");

  // Check if user came from lead capture
  useEffect(() => {
    const leadId = sessionStorage.getItem("leadId");
    if (!leadId) {
      // Redirect back to landing page if no lead data
      navigate("/");
    }
  }, [navigate]);

  // Auto-select payment option for Basic Plan (only one option)
  useEffect(() => {
    if (selectedProgram) {
      const programData = PROGRAMS.find((p) => p.id === selectedProgram);
      if (programData && programData.paymentOptions.length === 1) {
        setSelectedPaymentOption(programData.paymentOptions[0].type);
      }
    }
  }, [selectedProgram]);

  // Check if all selections are made
  const isFormComplete =
    selectedWebsiteType &&
    selectedTimeline &&
    selectedProgram &&
    selectedPaymentOption;

  const handleLaunchBusiness = () => {
    if (!isFormComplete) return;

    // Get full program and payment option details
    const programData = PROGRAMS.find((p) => p.id === selectedProgram);
    const paymentOptionData = programData.paymentOptions.find(
      (o) => o.type === selectedPaymentOption
    );

    // Store selections in sessionStorage
    const orderData = {
      websiteType: selectedWebsiteType,
      timeline: selectedTimeline,
      program: selectedProgram,
      programName: programData.name,
      paymentOption: selectedPaymentOption,
      paymentOptionData: paymentOptionData,
    };
    sessionStorage.setItem("orderData", JSON.stringify(orderData));

    // Navigate to checkout page
    // Use "/checkout" for real Stripe payment or "/test-checkout" for testing
    navigate("/checkout");
  };

  // Get selected program details
  const selectedProgramData = PROGRAMS.find((p) => p.id === selectedProgram);

  return (
    <Layout>
      <div className="py-8 md:py-12 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Package Selection Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 text-center">
              Choose Your Website Package
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Select your preferences below to get started
            </p>

            <div className="space-y-6">
              {/* Step 1: What Type of Website */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-900 text-white text-sm mr-3">
                    1
                  </span>
                  What Type of Website Are You Looking to Build?
                </label>
                <select
                  value={selectedWebsiteType}
                  onChange={(e) => setSelectedWebsiteType(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 bg-white"
                >
                  <option value="">Select website type...</option>
                  <option value="business">Business Website</option>
                  <option value="personal">Personal / Brand Website</option>
                  <option value="service">Service / Booking Website</option>
                  <option value="ecommerce">Online Store (E-commerce)</option>
                  <option value="landing">Landing Page / Funnel</option>
                  <option value="portfolio">Portfolio Website</option>
                  <option value="blog">Blog / Content Website</option>
                  <option value="notsure">Not Sure — Recommend for Me</option>
                </select>
              </div>

              {/* Step 2: How Quickly Do You Want It Built */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-900 text-white text-sm mr-3">
                    2
                  </span>
                  How Quickly Do You Want It Built?
                </label>
                <select
                  value={selectedTimeline}
                  onChange={(e) => setSelectedTimeline(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 bg-white"
                >
                  <option value="">Select timeline...</option>
                  <option value="asap">ASAP (Priority Build)</option>
                  <option value="7days">7 Days</option>
                  <option value="14days">14 Days</option>
                  <option value="norush">No Rush</option>
                </select>
              </div>

              {/* Step 3: Choose Program */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-900 text-white text-sm mr-3">
                    3
                  </span>
                  Choose Your Package
                </label>

                <div className="grid md:grid-cols-3 gap-6">
                  {PROGRAMS.map((program) => (
                    <div
                      key={program.id}
                      onClick={() => {
                        setSelectedProgram(program.id);
                        setSelectedPaymentOption(""); // Reset payment option when program changes
                      }}
                      className={`relative p-6 border-2 rounded-xl cursor-pointer transition-all ${
                        selectedProgram === program.id
                          ? "border-gray-900 bg-gray-50"
                          : "border-gray-300 hover:border-gray-500"
                      }`}
                    >
                      {program.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                            POPULAR
                          </span>
                        </div>
                      )}

                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {program.name}
                      </h3>
                      <p className="text-3xl font-bold text-gray-900 mb-2">
                        {program.priceDisplay}
                      </p>
                      <p className="text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200">
                        {program.description}
                      </p>

                      <ul className="space-y-2 mt-4">
                        {program.features.map((feature, index) => (
                          <li
                            key={index}
                            className="text-sm text-gray-700 flex items-start"
                          >
                            <svg
                              className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Payment Options (show only when a program with multiple options is selected) */}
                {selectedProgram &&
                  selectedProgramData &&
                  selectedProgramData.paymentOptions.length > 1 && (
                    <div className="mt-6">
                      <label className="block text-base font-semibold text-gray-700 mb-3">
                        Select Payment Option
                      </label>
                      <div className="space-y-3">
                        {selectedProgramData.paymentOptions.map(
                          (option, index) => (
                            <label
                              key={index}
                              className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                selectedPaymentOption === option.type
                                  ? "border-blue-600 bg-blue-50"
                                  : "border-gray-300 hover:border-blue-400"
                              }`}
                            >
                              <input
                                type="radio"
                                name="paymentOption"
                                value={option.type}
                                checked={selectedPaymentOption === option.type}
                                onChange={(e) =>
                                  setSelectedPaymentOption(e.target.value)
                                }
                                className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="ml-3 flex-1">
                                <span className="block font-semibold text-gray-900">
                                  {option.label}
                                </span>
                                <span className="block text-sm text-gray-600">
                                  {option.display}
                                </span>
                              </span>
                            </label>
                          )
                        )}
                      </div>
                    </div>
                  )}
              </div>

              {/* Step 4: Launch Button */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-900 text-white text-sm mr-3">
                    4
                  </span>
                  Ready to Get Started?
                </label>

                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={!isFormComplete}
                  onClick={handleLaunchBusiness}
                >
                  PROCEED TO CHECKOUT
                </Button>

                {!isFormComplete && (
                  <p className="text-sm text-gray-500 text-center mt-2">
                    Please complete all selections above
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BlueprintPage;
