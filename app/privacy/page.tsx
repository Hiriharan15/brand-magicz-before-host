import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Brand Magicz',
  description: 'Privacy Notice for Brandmagicz Agency in accordance with the DPDP Act, 2023.',
};

export default function PrivacyPage() {
  return (
    <main className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Privacy Notice</h1>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Last Updated: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
        </header>

        <div className="space-y-12 text-gray-700 leading-relaxed">
          <section>
            <p className="text-lg">
              This Privacy Notice is published in accordance with the provisions of the Digital Personal Data Protection (DPDP) Act, 2023, and the DPDP Rules, 2025. This document explains how Brandmagicz Agency (&quot;Brandmagicz,&quot; &quot;We,&quot; &quot;Us,&quot; or &quot;Our&quot;) acts as a Data Fiduciary to collect, use, process, store, and protect your digital personal data. We are committed to processing your data in a manner that is lawful, fair, transparent, and respectful of your privacy rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">1. The Information We Collect</h2>
            <p className="mb-4">
              We practice strict data minimization. We only collect the personal data that is absolutely necessary for providing our products and services to you. The categories of digital personal data we collect include:
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Identity Data:</strong> First name, last name, date of birth (for age verification).</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Contact Data:</strong> Billing address, delivery address, email address, and mobile number.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Financial Data:</strong> Payment processing details (processed securely via our third-party payment gateways; we do not store full credit card numbers on our servers).</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Technical and Usage Data:</strong> IP address, browser type, device identifiers, platform interaction metrics, and purchase history.</span></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">2. The Purpose and Legal Basis for Processing</h2>
            <p className="mb-4">
              We process your personal data based on your explicit, affirmative consent or under the legitimate uses prescribed by the DPDP Act. We utilize your data for the following specific purposes:
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Order Fulfillment:</strong> To process transactions, manage logistics, and deliver the Ayurvedic and personal care products you have purchased.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Customer Support:</strong> To provide post-purchase assistance, handle returns, and resolve grievances.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Platform Optimization:</strong> To analyze user behavior to improve website functionality and product offerings.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Regulatory Compliance:</strong> To comply with tax laws (e.g., GST reporting) and consumer protection mandates.</span></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">3. Consent, Withdrawal, and Minor&apos;s Data</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-neutral-800 mb-2">3.1. Affirmative Consent</h3>
                <p>Your data is processed only after you provide free, specific, informed, and unambiguous consent via an affirmative action (e.g., clicking an unticked &quot;I Agree&quot; box).</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-800 mb-2">3.2. Withdrawal of Consent</h3>
                <p>You have the right to withdraw your consent at any time without facing any detrimental consequences regarding the use of the platform prior to withdrawal. You can withdraw consent by accessing the &quot;Privacy Preferences&quot; tab in your account dashboard or by contacting our Data Protection Officer. Upon withdrawal, we will cease processing your personal data, which may result in our inability to provide certain services.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-800 mb-2">3.3. Protection of Children&apos;s Data</h3>
                <p>Brandmagicz Agency does not knowingly collect or process personal data from individuals under the age of 18 without obtaining verifiable consent from a parent or lawful guardian. We strictly prohibit any tracking, behavioral monitoring, or targeted advertising directed at children.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">4. Data Sharing and Third-Party Processors</h2>
            <p className="mb-4">
              We do not sell your personal data to data brokers. However, to fulfill our services, we share necessary data with trusted third-party Data Processors. We maintain strict Data Processing Agreements (DPAs) with these entities to ensure they uphold DPDP Act standards. We share data with:
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Logistics and Fulfillment Partners:</strong> (e.g., courier services and quick-commerce platforms) for delivery execution.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Payment Gateways:</strong> For secure transaction processing.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Cloud Infrastructure Providers:</strong> For secure data hosting and server management.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Statutory Authorities:</strong> When required to comply with law enforcement requests, tax audits, or legal mandates.</span></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">5. Data Retention and Security Safeguards</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-neutral-800 mb-2">5.1. Storage Limitation</h3>
                <p>We retain your personal data only for as long as is necessary to fulfill the specific purpose for which it was collected, or to comply with overriding legal, accounting, or reporting requirements. Once the purpose is exhausted, or upon a valid request for erasure, your data will be permanently deleted or anonymized.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-800 mb-2">5.2. Security Controls</h3>
                <p>Brandmagicz Agency implements robust technical and organizational measures, including role-based access control (RBAC), data encryption in transit and at rest, and regular security audits, to protect your data against unauthorized access, disclosure, or alteration. In the unlikely event of a personal data breach, we will notify both the Data Protection Board of India and the affected individuals in accordance with statutory timelines.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">6. Your Rights as a Data Principal</h2>
            <p className="mb-4">Under the DPDP Act, 2023, you possess the following actionable rights regarding your personal data:</p>
            <ul className="space-y-3 mt-4">
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Right to Access:</strong> The right to obtain a summary of your personal data being processed and the identities of third-party processors it has been shared with.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Right to Correction and Erasure:</strong> The right to request the correction of inaccurate data, the updating of obsolete data, or the complete erasure of your personal data when it is no longer necessary for processing.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Right of Grievance Redressal:</strong> The right to have your privacy-related complaints addressed rapidly by our internal mechanisms.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span><strong>Right to Nominate:</strong> The right to nominate an individual to exercise these rights on your behalf in the event of your death or incapacity.</span></li>
            </ul>
            <p className="mt-6 italic text-sm text-gray-500">To exercise any of these rights, please submit a request via the &quot;Data Principal Rights Form&quot; in your account dashboard or email our Data Protection Officer.</p>
          </section>

          <section className="bg-neutral-900 text-white p-8 md:p-12 rounded-3xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-yellow-500/20 transition-colors duration-500"></div>
            <h2 className="text-2xl font-bold mb-8 relative z-10">7. Privacy Grievance Officer / Data Protection Officer (DPO)</h2>
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Name</p>
                <p className="font-semibold text-lg">Hiriharan Palani</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Designation</p>
                <p className="font-semibold text-lg">Data Protection Officer / Privacy Grievance Officer</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Email Address</p>
                <p className="font-semibold text-lg text-yellow-400">support@brandmagicz.com</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Postal Address</p>
                <p className="text-sm text-gray-300">129, 14th E Cross Rd, Gangadhar Nagar, 1st Phase, J. P. Nagar, Bengaluru, Karnataka 560078</p>
              </div>
            </div>
          </section>

          <section className="pt-12 border-t border-neutral-200">
            <h2 className="text-3xl font-bold text-neutral-900 mb-8">Engineering Compliance Roadmap</h2>
            <p className="mb-8 text-gray-500 italic">True compliance is achieved when these policies dictate the architecture of the digital platform itself. Our engineering team is committed to the following structural integrations:</p>
            
            <div className="grid gap-6 md:grid-cols-2">
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-neutral-900 mb-2">Consent Gateway</h3>
                <p className="text-sm">Implementation of distinct actions for T&C and Privacy Notice with explicit opt-in (no pre-ticked boxes).</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-neutral-900 mb-2">Multilingual Infrastructure</h3>
                <p className="text-sm">Localization toggle for all 22 official languages to ensure linguistic transparency.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-neutral-900 mb-2">Privacy Control Center</h3>
                <p className="text-sm">Dedicated dashboard tab for users to view data, manage sharing, and trigger erasure workflows.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-neutral-900 mb-2">Legacy Remediation</h3>
                <p className="text-sm">Retrospective application of consent for historical datasets to ensure full statutory compliance.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
