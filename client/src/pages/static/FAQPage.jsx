import React, { useState } from "react";
import Layout from "@/components/layout/Layout";

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What services does KinetiCoders offer?",
      answer:
        "KinetiCoders specializes in professional website design and development. We offer three packages: Basic ($497) for simple 1-3 page websites, Pro ($1,497) for semi-custom sites with advanced features, and Elite ($2,498) for fully custom websites with premium support.",
    },
    {
      question: "How long does it take to build my website?",
      answer:
        "Delivery times vary by package: Basic packages are delivered in 10-14 days, Pro packages in 7-10 days, and Elite packages in 5-7 days with prioritized service.",
    },
    {
      question: "Do I need technical knowledge to work with you?",
      answer:
        "No technical knowledge required! We handle all the technical aspects of building your website. You simply provide your content, preferences, and feedback during the revision process.",
    },
    {
      question: "What's included in each package?",
      answer:
        "The Basic package includes 1-3 pages with template design. The Pro package includes up to 7 pages with semi-custom design and booking forms. The Elite package includes up to 12 pages with fully custom design, payment integration, SEO, and 30-day post-launch support.",
    },
    {
      question: "Is there a refund policy?",
      answer:
        "Due to the custom nature of our services and the work involved, all sales are final once we begin development. However, we're committed to your satisfaction and include multiple rounds of revisions in each package.",
    },
    {
      question: "Do you provide hosting and domain setup?",
      answer:
        "Yes! All packages include domain and hosting connection assistance. We'll help you get set up with a reliable hosting provider and connect your custom domain.",
    },
    {
      question: "Can I update my website after it's built?",
      answer:
        "Yes! We can provide training on how to make basic content updates, or you can hire us for ongoing maintenance. Elite package customers receive 30 days of post-launch support for any issues or updates.",
    },
    {
      question: "What if I need more pages or features later?",
      answer:
        "You can always upgrade or add additional features after your initial website is complete. Contact us at info@kineticoders.com to discuss your needs.",
    },
  ];

  return (
    <Layout>
      <div className="py-12 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-600 mb-12 text-center">
            Got questions? We've got answers!
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gray-50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Still have questions?
            </h2>
            <p className="text-gray-600 mb-4">
              We're here to help! Reach out to our support team.
            </p>
            <a
              href="mailto:info@kineticoders.com"
              className="inline-block bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FAQPage;
