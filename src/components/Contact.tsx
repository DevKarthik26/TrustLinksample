"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Enter a valid email address";
    if (formData.phone && !/^[\d\s\-\+\(\)]{7,}$/.test(formData.phone)) newErrors.phone = "Enter a valid phone number";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("submitting");
    setStatusMessage("Sending your inquiry...");

    try {
      // In production, replace with actual API call
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setStatusMessage("Thank you! Our team will contact you within 24 hours.");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Unable to send message. Please email us directly at info@trustlink.ae or call +971 4 567 8901.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="section bg-gray-light" aria-labelledby="contact-title">
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="contact-title" className="section-title mx-auto">
            Get In Touch
          </h2>
          <p className="section-sub">
            Reach out for parts inquiry, partnership, or support — our team replies within hours
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-dark mb-2">
                    Full Name <span className="text-accent-orange" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                    placeholder="John Doe"
                    required
                    aria-describedby={errors.name ? "name-error" : undefined}
                    aria-invalid={errors.name ? "true" : "false"}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-sm text-red-600" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-dark mb-2">
                    Email Address <span className="text-accent-orange" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                    placeholder="john@company.com"
                    required
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-invalid={errors.email ? "true" : "false"}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-sm text-red-600" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-dark mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`form-input ${errors.phone ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                    placeholder="+971 50 123 4567"
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    aria-invalid={errors.phone ? "true" : "false"}
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1.5 text-sm text-red-600" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website" className="block text-sm font-medium text-gray-dark mb-2">Website</label>
                  <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-dark mb-2">
                  Message <span className="text-accent-orange" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`form-input resize-none ${errors.message ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                  placeholder="Tell us about your parts requirement, equipment models, quantities, or any questions..."
                  required
                  aria-describedby={errors.message ? "message-error" : "message-hint"}
                  aria-invalid={errors.message ? "true" : "false"}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-sm text-red-600" role="alert">
                    {errors.message}
                  </p>
                )}
                <p id="message-hint" className="mt-1.5 text-sm text-gray-mid">
                  Include equipment make/model, part numbers, and quantities for faster quoting.
                </p>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </button>

              {(status === "success" || status === "error") && (
                <p
                  className={`text-center text-sm ${
                    status === "success" ? "text-green-700" : "text-red-700"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {statusMessage}
                </p>
              )}
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-4xl p-6 lg:p-8 shadow-[0_10px_20px_rgba(0,0,0,0.05)]">
              <h3 className="text-xl font-bold text-primary-dark mb-6">Contact Information</h3>
              <dl className="space-y-5 text-gray-dark">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent-orange/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-accent-orange" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-dark">Address</dt>
                    <dd className="mt-1 leading-relaxed">
                      Warehouse 19, Dubai Industrial City<br />
                      Dubai, United Arab Emirates
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent-orange/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-accent-orange" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-dark">Phone</dt>
                    <dd className="mt-1"><a href="tel:+97145678901" className="hover:text-accent-orange transition-colors">+971 4 567 8901</a></dd>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent-orange/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-accent-orange" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-dark">Email</dt>
                    <dd className="mt-1"><a href="mailto:info@trustlink.ae" className="hover:text-accent-orange transition-colors">info@trustlink.ae</a></dd>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-accent-orange/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-accent-orange" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-dark">Business Hours</dt>
                    <dd className="mt-1">Saturday – Thursday: 8:00 AM – 6:00 PM</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-4xl overflow-hidden" aria-label="Trust Link location map">
              <iframe
                title="Trust Link Location - Dubai Industrial City"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116408.72737410793!2d55.1707!3d24.8829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c649%3A0x2e6b9a9c3e3f1c4d!2sDubai%20Industrial%20City!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[350px] border-0"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}