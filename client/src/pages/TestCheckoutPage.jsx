import React, { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Button from "@/components/common/Button";
import { useNavigate } from "react-router-dom";
import { PROGRAMS } from "@/constants";
import toast from "react-hot-toast";

/**
 * Test Checkout Page - Bypasses Stripe for Testing
 * Use this page to test the flow without a Stripe account
 */
const TestCheckoutPage = () => {
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(null);
  const [leadData, setLeadData] = useState(null);
  const [leadId, setLeadId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from sessionStorage
  useEffect(() => {
    try {
      const storedOrderData = sessionStorage.getItem("orderData");
      const storedLeadData = sessionStorage.getItem("leadData");
      const storedLeadId = sessionStorage.getItem("leadId");

      if (!storedOrderData || !storedLeadData || !storedLeadId) {
        toast.error("Missing order information");
        navigate("/");
        return;
      }

      const parsedOrderData = JSON.parse(storedOrderData);
      const parsedLeadData = JSON.parse(storedLeadData);

      setOrderData(parsedOrderData);
      setLeadData(parsedLeadData);
      setLeadId(storedLeadId);
      setIsLoading(false);
    } catch (error) {
      console.error("Test checkout initialization error:", error);
      toast.error("Failed to initialize checkout");
      navigate("/");
    }
  }, [navigate]);

  const handleSimulatePayment = async () => {
    setIsProcessing(true);

    try {
      // Simulate payment using test endpoint
      const response = await fetch(`${import.meta.env.VITE_API_URL}/test/simulate-payment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          leadId,
          websiteType: orderData.websiteType,
          timeline: orderData.timeline,
          program: orderData.program,
          programName: orderData.programName,
          paymentPlan: orderData.paymentOption,
          amount: orderData.paymentOptionData.amount,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to simulate payment");
      }

      // Store order ID
      sessionStorage.setItem("orderId", data.orderId);

      // Clear any previous intake form submission flag
      sessionStorage.removeItem("intakeFormSubmitted");

      toast.success("Payment simulated successfully!");

      // Navigate to intake form
      setTimeout(() => {
        navigate("/intake");
      }, 1000);
    } catch (error) {
      console.error("Test payment error:", error);
      toast.error(error.message || "Failed to simulate payment");
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading || !orderData || !leadData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const programData = PROGRAMS.find((p) => p.id === orderData.program);

  return (
    <Layout>
      <div className="py-8 md:py-12 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Test Mode Banner */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <strong>TEST MODE:</strong> This page simulates payment without Stripe. Click "Simulate Payment" below to proceed to the intake form.
                </p>
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Test Checkout
            </h1>
            <p className="text-gray-600">
              Review your order and simulate payment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Order Summary - Left Side */}
            <div className="md:col-span-2">
              {/* Customer Information */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Customer Information
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-semibold text-gray-900">
                      {leadData.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-semibold text-gray-900">
                      {leadData.email}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-semibold text-gray-900">
                      {leadData.phone}
                    </span>
                  </div>
                </div>
              </div>

              {/* Website Details */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Website Details
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Website Type:</span>
                    <span className="font-semibold text-gray-900 capitalize">
                      {orderData.websiteType?.replace(/([A-Z])/g, ' $1').trim() || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Timeline:</span>
                    <span className="font-semibold text-gray-900">
                      {orderData.timeline === 'asap' ? 'ASAP (Priority Build)' :
                       orderData.timeline === '7days' ? '7 Days' :
                       orderData.timeline === '14days' ? '14 Days' :
                       orderData.timeline === 'norush' ? 'No Rush' : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Test Payment Button */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Simulate Payment
                </h2>
                <p className="text-gray-600 mb-6">
                  Click the button below to simulate a successful payment and proceed to the intake form.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleSimulatePayment}
                  loading={isProcessing}
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : "SIMULATE PAYMENT"}
                </Button>
              </div>
            </div>

            {/* Order Summary - Right Side */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Order Summary
                </h2>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {programData?.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {programData?.description}
                    </p>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Payment Plan:</span>
                      <span className="font-semibold text-gray-900">
                        {orderData.paymentOption === "one-time"
                          ? "One-time"
                          : "Split (2 payments)"}
                      </span>
                    </div>

                    {orderData.paymentOption === "split" && (
                      <>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">Today:</span>
                          <span className="font-semibold text-gray-900">
                            ${orderData.paymentOptionData.amount}
                          </span>
                        </div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">In 30 days:</span>
                          <span className="font-semibold text-gray-900">
                            ${orderData.paymentOptionData.amount}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-gray-900">
                        {orderData.paymentOption === "split"
                          ? "Due Today:"
                          : "Total:"}
                      </span>
                      <span className="text-2xl font-bold text-gray-900">
                        ${orderData.paymentOptionData.amount}
                      </span>
                    </div>
                  </div>

                  {orderData.paymentOption === "split" && (
                    <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-600">
                      <p>
                        Second payment of ${orderData.paymentOptionData.amount}{" "}
                        will be automatically charged in 30 days.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TestCheckoutPage;
