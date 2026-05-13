import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Brand Magicz',
  description: 'Terms and Conditions for using the Brand Magicz website and services.',
};

export default function TermsPage() {
  return (
    <main className="pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Terms &amp; Conditions</h1>
          <p className="text-gray-500 text-lg uppercase tracking-widest font-medium">PLEASE READ THESE TERMS AND CONDITIONS OF USE CAREFULLY.</p>
        </header>

        <div className="space-y-12 text-gray-700 leading-relaxed">
          <section className="bg-yellow-50/50 border-l-4 border-yellow-400 p-8 rounded-r-2xl">
            <p className="italic font-medium text-neutral-800 text-lg">
              BY USING THE SITE, YOU INDICATE YOUR ACCEPTANCE OF THESE TERMS AND CONDITIONS. IF YOU DO NOT ACCEPT THESE TERMS AND CONDITIONS, THEN PLEASE REFRAIN FROM USING THIS SITE.
            </p>
          </section>

          <section>
            <p>
              <strong className="text-neutral-900">brandmagicz.com</strong> (&quot;Site&quot;) is owned by Brandmagicz Agency, having its registered office at 129, 14th E Cross Rd, Gangadhar Nagar, 1st Phase, J. P. Nagar, Bengaluru, Karnataka 560078. brandmagicz.com reserves the right to change the nature of this relationship at any time, and to revise these T&amp;C from time to time. Users who violate these T&amp;C will have their access canceled and they may permanently be banned from using the Site. Users should check these T&amp;C periodically. By using the Site after we post changes to these T&amp;C, you agree to accept those changes, whether or not you actually reviewed them.
            </p>
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100">
                <span className="block font-bold text-neutral-900 uppercase text-xs tracking-widest mb-2 text-yellow-600">Customer / You</span>
                <p className="text-sm leading-relaxed">The person or company who place an order via the website to purchase any of the products.</p>
              </div>
              <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100">
                <span className="block font-bold text-neutral-900 uppercase text-xs tracking-widest mb-2 text-yellow-600">Products / Services</span>
                <p className="text-sm leading-relaxed">The products or services offered for sale or hire by brandmagicz.com on the site.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">Cookies</h2>
            <p>
              &quot;Cookies&quot; are small encrypted data files (containing references to user ID information supplied by the user and stored on our secure server) that may write to your hard drive once you have accessed a website. brandmagicz.com uses cookies to enhance your viewing experience with us. To learn more about how we protect customer information, please review our Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">Trademark, Copyright and Restriction</h2>
            <div className="space-y-4">
              <p>
                This site is controlled and operated by Brandmagicz Agency. All material on this site, including images, illustrations, audio clips, and video clips, are protected by copyrights, trademarks, and other intellectual property rights that are owned and controlled by us or by other parties that have licensed their material to us. brandmagicz.com logo, name, and design are ALL RIGHTS RESERVED. All other trademarks, product names, and company names or logos cited herein are the property of their respective owners.
              </p>
              <p>
                You may not reproduce, perform, create derivative works from, republish, upload, post, transmit, or distribute in any way whatsoever any Materials from the Site without our prior written permission. Printing Materials for any reason, or transferring Materials for use on any other website, or the modification, distribution, or republication of Materials without our prior written permission is strictly prohibited.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">Account and Registration Obligations</h2>
            <div className="space-y-4">
              <p>
                &quot;Your Information&quot; is defined as any information you provide to us in the registration, buying or listing process, in the feedback area or through any email feature. We will protect Your Information in accordance with our Privacy Policy. If you use the Site, you are responsible for maintaining the confidentiality of Your Account and Password and for restricting access to your computer, and you agree to accept responsibility for all activities that occur under Your Account or Password.
              </p>
              <p>
                brandmagicz.com shall not be liable to any person for any loss or damage which may arise as a result of any failure by you to protect your password or account. If you know or suspect that someone else knows your password you should notify us by contacting us immediately.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">Product or Service Description</h2>
            <p>
              brandmagicz.com tries to be as accurate as possible. However, brandmagicz.com does not warrant that product descriptions or other content of this site is accurate, complete, reliable, current, or error-free. If a product offered by brandmagicz.com itself is not as described, your sole remedy is to reach out to us via email, or return it in unused condition.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">Cancellation by brandmagicz.com</h2>
            <p>
              Please note that there may be certain orders that we are unable to accept and must cancel. We reserve the right, at our sole discretion, to refuse or cancel any order for any reason. Some situations that may result in your order being cancelled include limitations on quantities available for purchase, inaccuracies or errors in product or pricing information, or problems identified by our credit and fraud avoidance department.
            </p>
          </section>

          <section className="p-6 bg-red-50 border border-red-100 rounded-2xl">
            <h2 className="text-lg font-bold text-red-700 mb-2">Damage Claims or Shortages</h2>
            <p className="text-red-600 font-medium italic">
              Important Notice: Any claims for damage and/or shortages MUST be reported to support@brandmagicz.com within 48 hours without exception. Be sure to check your deliveries upon receipt.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">Returns &amp; Exchanges</h2>
            <p className="mb-4">
              Our policy lasts for 30 days. If 30 days have elapsed since your purchase, we unfortunately can&apos;t offer you a refund or exchange. A product is eligible for return or exchange if it fulfills one or more of the following conditions:
            </p>
            <ul className="space-y-3">
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span>Was delivered in a physically damaged condition or missing parts or accessories.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span>Product delivered is different from what was ordered.</span></li>
              <li className="flex gap-3"><span className="text-yellow-500 font-bold">•</span><span>Product delivered does not match the description on the product detail page.</span></li>
            </ul>
          </section>

          <section className="bg-neutral-900 text-white p-8 md:p-12 rounded-3xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <h2 className="text-2xl font-bold mb-8 border-b border-white/10 pb-2 relative z-10">Statutory E-Commerce Compliance</h2>
            <div className="space-y-8 relative z-10">
              <p className="text-gray-300">In compliance with the Consumer Protection (E-Commerce) Rules, 2020, Brandmagicz Agency ensures transparent pricing and clear breakdown of charges. If you have any complaints, please contact our Resident Grievance Officer:</p>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Name</p>
                  <p className="font-semibold text-lg">Hiriharan Palani</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Designation</p>
                  <p className="font-semibold text-lg">Resident Grievance Officer</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Email Address</p>
                  <p className="font-semibold text-lg text-yellow-400">support@brandmagicz.com</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Phone Number</p>
                  <p className="font-semibold text-lg">+91 93803 37352</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 border-b pb-2">Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts located in Bengaluru, Karnataka, India.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
