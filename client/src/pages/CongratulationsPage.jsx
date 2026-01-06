import React, { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import Button from "@/components/common/Button";
import { PROGRAMS } from "@/constants";

/**
 * Congratulations Page (Page 4)
 * Order confirmation and next steps
 */
const CongratulationsPage = () => {
  const [orderId, setOrderId] = useState("");
  const [leadData, setLeadData] = useState(null);
  const [orderData, setOrderData] = useState(null);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    // Load data from sessionStorage
    const storedOrderId = sessionStorage.getItem("orderId");
    const storedLeadData = sessionStorage.getItem("leadData");
    const storedOrderData = sessionStorage.getItem("orderData");

    if (storedOrderId) setOrderId(storedOrderId);
    if (storedLeadData) setLeadData(JSON.parse(storedLeadData));
    if (storedOrderData) setOrderData(JSON.parse(storedOrderData));

    // Hide confetti after 5 seconds
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const programData = orderData
    ? PROGRAMS.find((p) => p.id === orderData.program)
    : null;

  return (
    <Layout>
      <div className="py-4 md:py-12 bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-screen relative overflow-hidden">
        {/* Confetti Animation */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-fall"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`,
                }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: [
                      "#FFFFFF",
                      "#D1D5DB",
                      "#9CA3AF",
                      "#6B7280",
                      "#E5E7EB",
                    ][Math.floor(Math.random() * 5)],
                  }}
                />
              </div>
            ))}
          </div>
        )}

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Success Icon and Headings */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
              <svg
                className="w-12 h-12 text-green-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🎉 Congratulations, {leadData?.name?.split(" ")[0]}!
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-200 mb-6">
              Your Website Package is Confirmed!
            </h2>
          </div>

          {/* Order Confirmation Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10 mb-8">
            {/* Order Details */}
            <div className="border-b border-gray-200 pb-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Order Confirmation
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Number:</span>
                  <span className="font-mono font-semibold text-gray-900">
                    #{orderId}
                  </span>
                </div>
                {programData && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Program:</span>
                      <span className="font-semibold text-gray-900">
                        {programData.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount Paid:</span>
                      <span className="font-semibold text-green-600">
                        ${orderData?.paymentOptionData?.amount}
                      </span>
                    </div>
                    {orderData?.paymentOptionData?.type === "split" && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Next Payment:</span>
                        <span className="font-semibold text-gray-900">
                          ${orderData.paymentOptionData.amount} (Due in 30 days)
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Next Steps */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                What Happens Next?
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: `✓ Confirmation email sent to ${leadData?.email || 'your email'}`,
                    desc: "Check your inbox for your order details and receipt",
                    icon: (
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    ),
                  },
                  {
                    title: "✓ Our team will contact you within 24 hours",
                    desc: "We'll reach out to discuss your requirements and preferences",
                    icon: (
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    ),
                  },
                  {
                    title: "✓ Gather your content and materials",
                    desc: "Start preparing logos, text, images, and any specific requirements for your website",
                    icon: (
                      <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                    ),
                  },
                  {
                    title: `✓ Your website will be delivered on schedule!`,
                    desc: programData?.features?.find(f => f.includes('Delivery')) || 'Professional website delivered as promised',
                    icon: (
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    ),
                  },
                ].map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-gray-900"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        {step.icon || (
                          <path
                            fillRule="evenodd"
                            d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 9h4v2H8V9z"
                            clipRule="evenodd"
                          />
                        )}
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {step.title}
                      </h4>
                      <p className="text-sm text-gray-600">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Success Message */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 text-center border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Thank You for Choosing KinetiCoders!
              </h3>
              <p className="text-gray-700 mb-2">
                We're excited to build your professional website
              </p>
              <p className="text-sm text-gray-600">
                Check your email for confirmation and next steps
              </p>
            </div>
          </div>

          {/* Support Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Need Help?
            </h3>
            <p className="text-gray-600 mb-4">
              Our team is here to assist you with your website project
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:info@kineticoders.com"
                className="text-gray-900 hover:text-gray-700 font-medium text-sm"
              >
                info@kineticoders.com
              </a>
              <span className="text-gray-400">|</span>
              <a
                href="/faq"
                className="text-gray-900 hover:text-gray-700 font-medium text-sm"
              >
                Visit FAQ
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Confetti animation styles */}
      <style jsx>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }
        .animate-fall {
          animation: fall linear infinite;
        }
      `}</style>
    </Layout>
  );
};

export default CongratulationsPage;
