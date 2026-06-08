'use client';

import { useState, Suspense, type FocusEvent, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  HelpCircle,
  Send
} from 'lucide-react';
import { api } from '@/lib/api';

function ContactContent() {
  const searchParams = useSearchParams();
  const [activeForm, setActiveForm] = useState<'enquiry' | 'admission'>(() =>
    searchParams?.get('admission') === 'true' ? 'admission' : 'enquiry'
  );
  
  // Enquiry form state
  const [enquiryData, setEnquiryData] = useState({
    name: '',
    email: '',
    mobile_number: '',
    message: ''
  });
  
  // Admission form state
  const [admissionData, setAdmissionData] = useState(() => ({
    student_name: '',
    parent_name: '',
    mobile_number: '',
    class_name: searchParams?.get('class') ?? '',
    school_name: '',
    address: ''
  }));

  // Submission messages
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Sync aria-invalid attribute with native validity state
  const syncAriaInvalid = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
    if (!el.checkValidity()) {
      el.setAttribute('aria-invalid', 'true');
    } else {
      el.removeAttribute('aria-invalid');
    }
  };

  const handleBlur = (
    e: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    syncAriaInvalid(e.target);
  };

  const handleInput = (
    e: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.currentTarget;
    if (target.checkValidity && target.checkValidity()) {
      target.removeAttribute('aria-invalid');
    }
  };

  // Submit General Enquiry
  const handleEnquirySubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');
    
    const formElements = Array.from(e.currentTarget.elements) as Array<
      HTMLElement & { checkValidity?: () => boolean }
    >;
    let isFormValid = true;
    
    // Sync ARIA states on all inputs before validation check
    for (const el of formElements) {
      if (el.checkValidity && !el.checkValidity()) {
        syncAriaInvalid(el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement);
        isFormValid = false;
      }
    }
    
    if (!isFormValid) return;
    
    setSubmitting(true);
    try {
      await api.submitEnquiry(enquiryData);
      setSuccessMsg('Thank you for contacting us! We have received your query and will call you back shortly.');
      setEnquiryData({ name: '', email: '', mobile_number: '', message: '' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to submit enquiry. Please check your connection and try again.';
      setErrorMsg(message);
    } finally {
      setSubmitting(false);
    }
  };

  // Submit Online Admission Form
  const handleAdmissionSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    const formElements = Array.from(e.currentTarget.elements) as Array<
      HTMLElement & { checkValidity?: () => boolean }
    >;
    let isFormValid = true;

    // Sync ARIA states on all inputs before validation check
    for (const el of formElements) {
      if (el.checkValidity && !el.checkValidity()) {
        syncAriaInvalid(el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement);
        isFormValid = false;
      }
    }

    if (!isFormValid) return;

    setSubmitting(true);
    try {
      await api.submitAdmission(admissionData);
      setSuccessMsg(`Congratulations! Online registration for ${admissionData.student_name} was successful. Our administrative team will reach out within 24 hours to schedule the syllabus verification and slot allocation.`);
      setAdmissionData({
        student_name: '',
        parent_name: '',
        mobile_number: '',
        class_name: '',
        school_name: '',
        address: ''
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to submit admission details. Please review inputs and try again.';
      setErrorMsg(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-[760px] mx-auto mb-16">
          <span className="section-badge text-secondary bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Contact & Admission
          </span>
          <h1 className="text-section text-brand-text mt-6">
            Get in Touch With Us
          </h1>
          <p className="text-body-custom mt-6">
            Whether you have a general query or want to secure an admission slot, we are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Card Details */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Info Box */}
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border space-y-6">
              <h2 className="text-xl font-bold font-heading text-brand-text border-b border-border pb-4">
                Office Information
              </h2>
              
              <ul className="space-y-6 font-body text-brand-text text-sm">
                <li className="flex items-start">
                  <div className="bg-blue-50 p-2.5 rounded-lg text-secondary shrink-0 mr-4 mt-0.5 border border-blue-100">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <strong className="text-brand-text block mb-0.5">Address</strong>
                    <span className="text-muted">Gyan Kunj Evening Classes,<br />Daudnagar, Aurangabad, Bihar - 824113</span>
                  </div>
                </li>
                
                <li className="flex items-start">
                  <div className="bg-blue-50 p-2.5 rounded-lg text-secondary shrink-0 mr-4 mt-0.5 border border-blue-100">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <strong className="text-brand-text block mb-0.5">Call Us</strong>
                    <a href="tel:+917488787648" className="hover:text-secondary font-semibold transition-colors">
                      +91 74887 87648
                    </a>
                    <span className="text-muted block text-xs mt-0.5">Office Hours: 03:00 PM - 08:00 PM</span>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="bg-blue-50 p-2.5 rounded-lg text-secondary shrink-0 mr-4 mt-0.5 border border-blue-100">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <strong className="text-brand-text block mb-0.5">Email Support</strong>
                    <a href="mailto:info@gyankunjclasses.com" className="hover:text-secondary transition-colors text-muted">
                      info@gyankunjclasses.com
                    </a>
                  </div>
                </li>
              </ul>

              {/* Direct Buttons */}
              <div className="pt-4 border-t border-border grid grid-cols-2 gap-4">
                <a
                  href="tel:+917488787648"
                  className="flex items-center justify-center space-x-2 bg-secondary hover:bg-secondary/90 text-white font-semibold font-body text-xs py-3 rounded-lg shadow-sm transition-all min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/917488787648?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20admission%20at%20Gyan%20Kunj%20Evening%20Classes."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold font-body text-xs py-3 rounded-lg shadow-sm transition-all min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-500"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border aspect-video relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14498.411603507116!2d84.4005!3d25.0298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398c566a7b7a1df5%3A0xe5434d284a7e94e5!2sDaudnagar%2C%20Bihar%20824113!5e0!3m2!1sen!2sin!4v1780910000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gyan Kunj Location Map"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Toggle Form */}
          <div className="lg:col-span-7">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border space-y-6">
              
              {/* Form Toggles */}
              <div className="flex border-b border-border pb-4">
                <button
                  onClick={() => { setActiveForm('enquiry'); setSuccessMsg(''); setErrorMsg(''); }}
                  className={`flex-1 pb-3 text-sm font-semibold font-body border-b-2 text-center transition-all min-h-[44px] ${
                    activeForm === 'enquiry'
                      ? 'border-secondary text-secondary'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <HelpCircle className="h-4 w-4 inline mr-2 -mt-0.5" />
                  General Enquiry
                </button>
                <button
                  onClick={() => { setActiveForm('admission'); setSuccessMsg(''); setErrorMsg(''); }}
                  className={`flex-1 pb-3 text-sm font-semibold font-body border-b-2 text-center transition-all min-h-[44px] ${
                    activeForm === 'admission'
                      ? 'border-secondary text-secondary'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <FileText className="h-4 w-4 inline mr-2 -mt-0.5" />
                  Online Admission Registration
                </button>
              </div>

              {/* Success/Error Alerts */}
              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body animate-fadeIn">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl flex items-start space-x-3 text-sm font-body animate-fadeIn">
                  <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Form Render */}
              {activeForm === 'enquiry' ? (
                // 1. General Enquiry Form
                <form onSubmit={handleEnquirySubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="enquiry_name" className="text-xs font-bold text-brand-text font-heading">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="enquiry_name"
                        required
                        value={enquiryData.name}
                        onBlur={handleBlur}
                        onInput={handleInput}
                        onChange={(e) => setEnquiryData({ ...enquiryData, name: e.target.value })}
                        placeholder="Enter your name"
                        className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                      />
                      <span className="error-message hidden text-xxs text-rose-500 font-body mt-1">
                        ❌ Please enter your full name.
                      </span>
                    </div>

                    {/* Mobile Number */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="enquiry_mobile" className="text-xs font-bold text-brand-text font-heading">
                        Mobile Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="enquiry_mobile"
                        required
                        pattern="^[0-9]{10,15}$"
                        value={enquiryData.mobile_number}
                        onBlur={handleBlur}
                        onInput={handleInput}
                        onChange={(e) => setEnquiryData({ ...enquiryData, mobile_number: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                      />
                      <span className="error-message hidden text-xxs text-rose-500 font-body mt-1">
                        ❌ Please provide a valid mobile number (10-12 digits).
                      </span>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="enquiry_email" className="text-xs font-bold text-brand-text font-heading">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      id="enquiry_email"
                      value={enquiryData.email}
                      onBlur={handleBlur}
                      onInput={handleInput}
                      onChange={(e) => setEnquiryData({ ...enquiryData, email: e.target.value })}
                      placeholder="your.email@example.com"
                      className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                    />
                    <span className="error-message hidden text-xxs text-rose-500 font-body mt-1">
                      ❌ Please enter a valid email format.
                    </span>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="enquiry_message" className="text-xs font-bold text-brand-text font-heading">
                      Your Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="enquiry_message"
                      required
                      minLength={5}
                      rows={4}
                      value={enquiryData.message}
                      onBlur={handleBlur}
                      onInput={handleInput}
                      onChange={(e) => setEnquiryData({ ...enquiryData, message: e.target.value })}
                      placeholder="Type your question or enquiry detail here..."
                      className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all resize-none"
                    ></textarea>
                    <span className="error-message hidden text-xxs text-rose-500 font-body mt-1">
                      ❌ Message must be at least 5 characters.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-secondary hover:bg-secondary/90 disabled:bg-slate-300 text-white font-bold font-body px-6 py-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Submitting query...' : 'Send Enquiry Request'}</span>
                  </button>
                </form>
              ) : (
                // 2. Online Admission Form
                <form onSubmit={handleAdmissionSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Student Name */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="student_name" className="text-xs font-bold text-brand-text font-heading">
                        Student Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="student_name"
                        required
                        value={admissionData.student_name}
                        onBlur={handleBlur}
                        onInput={handleInput}
                        onChange={(e) => setAdmissionData({ ...admissionData, student_name: e.target.value })}
                        placeholder="Full name of student"
                        className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                      />
                      <span className="error-message hidden text-xxs text-rose-500 font-body mt-1">
                        ❌ Student name is required.
                      </span>
                    </div>

                    {/* Parent Name */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="parent_name" className="text-xs font-bold text-brand-text font-heading">
                        Parent / Guardian Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="parent_name"
                        required
                        value={admissionData.parent_name}
                        onBlur={handleBlur}
                        onInput={handleInput}
                        onChange={(e) => setAdmissionData({ ...admissionData, parent_name: e.target.value })}
                        placeholder="Father's or mother's name"
                        className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                      />
                      <span className="error-message hidden text-xxs text-rose-500 font-body mt-1">
                        ❌ Parent/Guardian name is required.
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Mobile Number */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="student_mobile" className="text-xs font-bold text-brand-text font-heading">
                        Mobile Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="student_mobile"
                        required
                        pattern="^[0-9]{10,15}$"
                        value={admissionData.mobile_number}
                        onBlur={handleBlur}
                        onInput={handleInput}
                        onChange={(e) => setAdmissionData({ ...admissionData, mobile_number: e.target.value })}
                        placeholder="Parent contact mobile number"
                        className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                      />
                      <span className="error-message hidden text-xxs text-rose-500 font-body mt-1">
                        ❌ Valid mobile number is required (10-12 digits).
                      </span>
                    </div>

                    {/* Class Selection */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="student_class" className="text-xs font-bold text-brand-text font-heading">
                        Target Class / Stream <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="student_class"
                        required
                        value={admissionData.class_name}
                        onBlur={handleBlur}
                        onChange={(e) => {
                          setAdmissionData({ ...admissionData, class_name: e.target.value });
                          e.target.removeAttribute('aria-invalid');
                        }}
                        className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                      >
                        <option value="">Select Grade</option>
                        <option value="Class 6">Class 6 (Foundation)</option>
                        <option value="Class 7">Class 7 (Foundation)</option>
                        <option value="Class 8">Class 8 (Foundation)</option>
                        <option value="Class 9">Class 9 (Excellence)</option>
                        <option value="Class 10">Class 10 (Excellence - Board)</option>
                        <option value="Class 11 Science">Class 11 Science (PCMB)</option>
                        <option value="Class 11 Commerce">Class 11 Commerce</option>
                        <option value="Class 12 Science">Class 12 Science (PCMB - Board)</option>
                        <option value="Class 12 Commerce">Class 12 Commerce (Board)</option>
                      </select>
                      <span className="error-message hidden text-xxs text-rose-500 font-body mt-1">
                        ❌ Please select a class.
                      </span>
                    </div>
                  </div>

                  {/* School Name */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="student_school" className="text-xs font-bold text-brand-text font-heading">
                      Current School Name (Optional)
                    </label>
                    <input
                      type="text"
                      id="student_school"
                      value={admissionData.school_name}
                      onBlur={handleBlur}
                      onInput={handleInput}
                      onChange={(e) => setAdmissionData({ ...admissionData, school_name: e.target.value })}
                      placeholder="e.g. DAV Public School, Project School"
                      className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                    />
                  </div>

                  {/* Address */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="student_address" className="text-xs font-bold text-brand-text font-heading">
                      Residential Address / Locality
                    </label>
                    <input
                      type="text"
                      id="student_address"
                      value={admissionData.address}
                      onBlur={handleBlur}
                      onInput={handleInput}
                      onChange={(e) => setAdmissionData({ ...admissionData, address: e.target.value })}
                      placeholder="e.g. Daudnagar Ward No. 12, Naya Bazar"
                      className="border border-border bg-surface text-brand-text rounded-xl px-4 py-3.5 text-sm font-body focus:outline-none focus:border-secondary transition-all min-h-[48px]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-secondary hover:bg-secondary/90 disabled:bg-slate-300 text-white font-bold font-body px-6 py-4 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 min-h-[48px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
                  >
                    <FileText className="h-4 w-4" />
                    <span>{submitting ? 'Submitting registration...' : 'Submit Admission Application'}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-full flex items-center justify-center py-12 font-body text-slate-400">Loading form options...</div>}>
      <ContactContent />
    </Suspense>
  );
}
