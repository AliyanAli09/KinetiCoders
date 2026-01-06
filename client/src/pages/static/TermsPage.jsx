import React from "react";
import Layout from "@/components/layout/Layout";

const TermsPage = () => {
  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Terms of Service
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-700 mb-4">
              By accessing and using KinetiCoders.com, you accept and agree to
              be bound by the terms and provision of this agreement.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              2. Services Provided
            </h2>
            <p className="text-gray-700 mb-4">
              KinetiCoders provides professional website design and development services.
              We offer three package tiers: Basic, Pro, and Elite. Each package includes
              specific deliverables, revision rounds, and delivery timelines as outlined
              in the package description at the time of purchase.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              3. Payment Terms
            </h2>
            <p className="text-gray-700 mb-4">
              All payments are processed securely through Stripe. By making a
              purchase, you agree to provide current, complete, and accurate
              purchase and account information. Payment is required in full before
              work begins on your project.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              4. Project Timeline
            </h2>
            <p className="text-gray-700 mb-4">
              Delivery timelines are estimates and may vary based on project complexity
              and client responsiveness. Basic packages: 10-14 days, Pro packages: 7-10 days,
              Elite packages: 5-7 days. Timeline begins after all required content and
              assets are received from the client.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              5. Revisions
            </h2>
            <p className="text-gray-700 mb-4">
              Each package includes a specific number of revision rounds as stated in
              the package details. Additional revisions beyond the included amount may
              incur extra charges. Revisions must be requested within 30 days of initial
              delivery.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              6. Refund Policy
            </h2>
            <p className="text-gray-700 mb-4">
              Due to the custom nature of our services and the work involved, all sales
              are final once development begins. However, we are committed to your
              satisfaction and will work with you through the included revision rounds
              to ensure the final product meets your expectations.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              7. Intellectual Property
            </h2>
            <p className="text-gray-700 mb-4">
              Upon full payment, you receive full ownership and rights to the completed
              website. KinetiCoders retains the right to showcase your website in our
              portfolio unless otherwise requested.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              8. Client Responsibilities
            </h2>
            <p className="text-gray-700 mb-4">
              Clients are responsible for providing all necessary content, images, logos,
              and other materials in a timely manner. Delays in providing materials may
              affect the project timeline. Clients are also responsible for domain
              registration and hosting costs (we provide setup assistance).
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              9. Support and Maintenance
            </h2>
            <p className="text-gray-700 mb-4">
              Elite package customers receive 30 days of post-launch support for bug fixes
              and minor adjustments. Ongoing maintenance and updates beyond this period
              are available as separate services. Please contact us for maintenance plans.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
              10. Contact Information
            </h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about these Terms, please contact us at{" "}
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

export default TermsPage;
