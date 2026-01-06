import React from 'react';
import Layout from '@/components/layout/Layout';
import LeadCaptureForm from '@/components/forms/LeadCaptureForm';

/**
 * Landing Page (Page 1)
 * Lead capture page - collects name, email, and phone before showing package options
 * KinetiCoders - Digital Designs in Motion
 */
const LandingPage = () => {
  return (
    <Layout>
      <div className="py-8 md:py-12 bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-[calc(100vh-160px)] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                Get Your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white">
                  Professional Website
                </span>
              </h1>

              <p className="text-base md:text-lg text-gray-200 mb-2 max-w-xl mx-auto leading-relaxed font-semibold">
                Digital Designs in Motion
              </p>

              <p className="text-base md:text-lg text-gray-300 mb-6 max-w-xl mx-auto leading-relaxed">
                Transform your business with a stunning, modern website.
                Enter your info to explore our packages and get started today.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-8">
                <div className="flex items-center gap-2 text-white">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium">No credit card</span>
                </div>

                <div className="flex items-center gap-2 text-white">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium">Fast delivery</span>
                </div>

                <div className="flex items-center gap-2 text-white">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-medium">Professional design</span>
                </div>
              </div>
            </div>

            {/* Form Card with Rounded Corners */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10">
              <LeadCaptureForm />
            </div>

            {/* Social Proof */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-300">
                Trusted by businesses across multiple industries
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LandingPage;