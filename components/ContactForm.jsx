'use client';

import React, { useState, useRef } from 'react';
import { QUOTE_APPS_SCRIPT_URL } from '@/lib/quoteConfig';

const ENQUIRY_TYPE_LABELS = {
  'Waterproofing Systems': 'Waterproofing Systems (Terrace, Basement, Podium)',
  'Concrete Admixtures': 'Concrete Admixtures & Plasticizers',
  'Epoxy Flooring': 'Epoxy Flooring Systems',
  'Structural Repair': 'Structural Repair & Strengthening',
  'Grouts & Anchors': 'Grouts & Precision Anchoring',
  'Building & Joint Sealants': 'Building & Joint Sealants',
  'Specialized Coatings': 'Specialized Industrial Coatings',
  'General Inquiry': 'General Product Inquiry',
};

const INITIAL_FORM_DATA = {
  name: '',
  companyName: '',
  phone: '',
  email: '',
  productInterested: 'General Inquiry',
  message: '',
  company_website_check: '', // Honeypot field for spam protection
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const isSubmittingRef = useRef(false);
  const lastSubmissionRef = useRef({ signature: '', timestamp: 0 });

  const validateForm = (data) => {
    const name = data.name.trim();
    const phone = data.phone.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    const email = data.email.trim();
    const message = data.message.trim();

    if (name.length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return 'Please enter a valid phone number (7 to 15 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid email address.';
    }
    if (!data.productInterested) {
      return 'Please select an enquiry type.';
    }
    if (message.length < 5) {
      return 'Please describe your project location and requirement (at least 5 characters).';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent rapid double-click / concurrent submissions
    if (isSubmittingRef.current || status.state === 'submitting') {
      return;
    }

    const validationError = validateForm(formData);
    if (validationError) {
      setStatus({ state: 'error', message: validationError });
      return;
    }

    const trimmedPayload = {
      name: formData.name.trim(),
      company: formData.companyName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      enquiryType: ENQUIRY_TYPE_LABELS[formData.productInterested] || formData.productInterested,
      requirements: formData.message.trim(),
      company_website_check: formData.company_website_check,
    };

    // Prevent accidental duplicate submission of the exact same enquiry within 30 seconds
    const signature = `${trimmedPayload.email.toLowerCase()}|${trimmedPayload.phone}|${trimmedPayload.enquiryType}|${trimmedPayload.requirements}`;
    const now = Date.now();
    if (
      lastSubmissionRef.current.signature === signature &&
      now - lastSubmissionRef.current.timestamp < 30000
    ) {
      setStatus({
        state: 'error',
        message: 'This enquiry was just submitted. Please wait a moment before sending again.',
      });
      return;
    }

    if (!QUOTE_APPS_SCRIPT_URL) {
      setStatus({
        state: 'error',
        message:
          'Enquiry email service is not configured yet. Please call us directly at +91 93700 11133 or email info@swaatienterprises.com.',
      });
      return;
    }

    isSubmittingRef.current = true;
    setStatus({ state: 'submitting', message: '' });

    try {
      // Use text/plain to avoid CORS preflight failures on Google Apps Script Web Apps
      const res = await fetch(QUOTE_APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(trimmedPayload),
        redirect: 'follow',
      });

      const responseData = await res.json().catch(() => null);
      const sheetSaved = Boolean(responseData?.sheetSaved ?? responseData?.success);
      const emailFailed = responseData?.emailSent === false;

      if (res.ok && sheetSaved && !emailFailed) {
        lastSubmissionRef.current = { signature, timestamp: Date.now() };
        setStatus({
          state: 'success',
          message:
            responseData?.message ||
            'Thank you! Your requirement has been sent to Swaati Enterprises. Our technical engineer will contact you shortly.',
        });
        setFormData(INITIAL_FORM_DATA);
      } else if (res.ok && sheetSaved && emailFailed) {
        lastSubmissionRef.current = { signature, timestamp: Date.now() };
        setStatus({
          state: 'warning',
          message:
            responseData?.message ||
            'Your enquiry has been saved to our records, though the email notification could not be sent right now. Please do not submit again—call +91 93700 11133 if your requirement is urgent.',
        });
        setFormData(INITIAL_FORM_DATA);
      } else {
        setStatus({
          state: 'error',
          message:
            responseData?.message ||
            'Unable to submit your enquiry at this moment. Please try again or call us directly at +91 93700 11133.',
        });
      }
    } catch (err) {
      setStatus({
        state: 'error',
        message:
          'Network error: Unable to reach the enquiry service. Please check your internet connection or call +91 93700 11133.',
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 relative">
      {/* Honeypot field for spam protection (invisible to visitors) */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="company-website-hp">Leave this field empty</label>
        <input
          id="company-website-hp"
          type="text"
          name="company_website_check"
          tabIndex={-1}
          autoComplete="new-password"
          value={formData.company_website_check}
          onChange={(e) => setFormData({ ...formData, company_website_check: e.target.value })}
          className="w-0 h-0 p-0 m-0 border-0"
        />
      </div>

      {status.state === 'success' && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm font-semibold flex items-center gap-2">
          <span>✓ {status.message}</span>
        </div>
      )}

      {status.state === 'warning' && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-sm font-semibold flex items-center gap-2">
          <span>ℹ {status.message}</span>
        </div>
      )}

      {status.state === 'error' && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm font-semibold flex items-center gap-2">
          <span>⚠ {status.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <label htmlFor="contact-name" className="sr-only">Your Name</label>
          <input
            id="contact-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your Name *"
            className="w-full max-w-full px-3.5 sm:px-4 py-3 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-royal-600 focus:outline-none text-slate-800 text-base"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="sr-only">Company Name</label>
          <input
            id="contact-company"
            type="text"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="Company Name"
            className="w-full max-w-full px-3.5 sm:px-4 py-3 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-royal-600 focus:outline-none text-slate-800 text-base"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <label htmlFor="contact-phone" className="sr-only">Phone Number</label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="Phone Number *"
            className="w-full max-w-full px-3.5 sm:px-4 py-3 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-royal-600 focus:outline-none text-slate-800 text-base"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="sr-only">Email Address</label>
          <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Email Address *"
            className="w-full max-w-full px-3.5 sm:px-4 py-3 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-royal-600 focus:outline-none text-slate-800 text-base"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-enquiry-type" className="sr-only">Product or Enquiry Type</label>
        <select
          id="contact-enquiry-type"
          required
          value={formData.productInterested}
          onChange={(e) => setFormData({ ...formData, productInterested: e.target.value })}
          className="w-full max-w-full px-3.5 sm:px-4 py-3 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-royal-600 focus:outline-none text-slate-700 text-base"
        >
          <option value="Waterproofing Systems">Waterproofing Systems (Terrace, Basement, Podium)</option>
          <option value="Concrete Admixtures">Concrete Admixtures & Plasticizers</option>
          <option value="Epoxy Flooring">Epoxy Flooring Systems</option>
          <option value="Structural Repair">Structural Repair & Strengthening</option>
          <option value="Grouts & Anchors">Grouts & Precision Anchoring</option>
          <option value="Building & Joint Sealants">Building & Joint Sealants</option>
          <option value="Specialized Coatings">Specialized Industrial Coatings</option>
          <option value="General Inquiry">General Product Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="sr-only">Project Location and Requirement</label>
        <textarea
          id="contact-message"
          rows="4"
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Please describe your project location and requirement (e.g. area size, dampness problem, specification requirement)..."
          className="w-full max-w-full px-3.5 sm:px-4 py-3 border border-slate-300 rounded-xl bg-white resize-none focus:ring-2 focus:ring-royal-600 focus:outline-none text-slate-800 text-base"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status.state === 'submitting'}
        className="btn-primary text-white w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold shadow-md hover:shadow-lg transition-all text-sm sm:text-base text-center disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status.state === 'submitting' ? 'Sending Enquiry...' : 'Send Enquiry'}
      </button>
    </form>
  );
}
