import React from "react";
import Layout from "@/components/layout/Layout";

const PrivacyPage = () => {
  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Privacy Policy
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              1. Information We Collect
            </h2>
            <p className="text-gray-700 mb-4">
              We collect information you provide directly to us when you:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Submit a lead form (name, email, phone number)</li>
              <li>Purchase a website design package</li>
              <li>Communicate with us via email</li>
              <li>Provide content and materials for your website project</li>
            </ul>
            <p className="text-gray-700 mb-4">
              We also automatically collect certain information about your device
              when you visit our website, including IP address, browser type, and
              pages visited.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              2. How We Use Your Information
            </h2>
            <p className="text-gray-700 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Process your website design orders and payments</li>
              <li>Communicate with you about your project</li>
              <li>Send you order confirmations and project updates</li>
              <li>Provide customer support and respond to inquiries</li>
              <li>Build and deliver your custom website</li>
              <li>Improve our services and user experience</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              3. Information Sharing and Disclosure
            </h2>
            <p className="text-gray-700 mb-4">
              We do not sell, trade, or rent your personal information to third
              parties. We may share your information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li><strong>Payment Processing:</strong> We use Stripe to process payments.
              Your payment information is transmitted directly to Stripe and is not
              stored on our servers.</li>
              <li><strong>Email Services:</strong> We use SMTP email services to send
              you order confirmations and project updates.</li>
              <li><strong>Legal Requirements:</strong> We may disclose your information
              if required by law or in response to valid legal requests.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              4. Data Security
            </h2>
            <p className="text-gray-700 mb-4">
              We implement appropriate technical and organizational security measures
              to protect your personal information against unauthorized access, alteration,
              disclosure, or destruction. This includes:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Secure payment processing through Stripe (PCI-DSS compliant)</li>
              <li>Encrypted data transmission (HTTPS/SSL)</li>
              <li>Secure database storage with MongoDB</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              5. Data Retention
            </h2>
            <p className="text-gray-700 mb-4">
              We retain your personal information for as long as necessary to fulfill
              the purposes outlined in this Privacy Policy, unless a longer retention
              period is required by law. Order information and project files are retained
              for a minimum of 1 year for warranty and support purposes.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              6. Your Rights
            </h2>
            <p className="text-gray-700 mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Lodge a complaint with a data protection authority</li>
            </ul>
            <p className="text-gray-700 mb-4">
              To exercise these rights, please contact us at info@kineticoders.com
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              7. Cookies and Tracking
            </h2>
            <p className="text-gray-700 mb-4">
              We use session storage to maintain your progress through our order flow.
              We do not use third-party tracking cookies or analytics tools. Our website
              uses minimal cookies necessary for basic functionality.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              8. Third-Party Links
            </h2>
            <p className="text-gray-700 mb-4">
              Our website may contain links to third-party websites. We are not
              responsible for the privacy practices of these external sites. We
              encourage you to review their privacy policies.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              9. Changes to This Policy
            </h2>
            <p className="text-gray-700 mb-4">
              We may update this Privacy Policy from time to time. We will notify you
              of any changes by posting the new Privacy Policy on this page and updating
              the "Last updated" date at the top.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              10. Contact Us
            </h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about this Privacy Policy or our data practices,
              please contact us at{" "}
              <a
                href="mailto:info@kineticoders.com"
                className="text-gray-900 hover:underline"
              >
                info@kineticoders.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PrivacyPage;
