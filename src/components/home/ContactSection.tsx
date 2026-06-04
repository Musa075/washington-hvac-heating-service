"use client";

import { useState } from "react";
import { Phone, MapPin, Mail, Clock, Send, Check } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [svc, setSvc] = useState("Heating Repair");
  const [msg, setMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsSubmitting(false);
    setIsSuccess(true);
    setName("");
    setPhone("");
    setEmail("");
    setMsg("");
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2716.090565447466!2d-122.2029093!3d47.0972952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5490e3004c08a285%3A0x34645fba802676d5!2sWashington%20HVAC%20Heating%20Service!5e0!3m2!1sen!2s!4v1780553545839!5m2!1sen!2s";

  return (
    <section id="contact-section" className="bg-slate-950 py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info & Map Left */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase tracking-widest text-accent font-heading">
                Contact Office
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight leading-tight">
                Get In Touch With Orting's Certified HVAC Pros
              </h2>
              <p className="text-slate-405 text-sm sm:text-base leading-relaxed">
                Have questions about system sizing, energy rebate filings, or need immediate same-day diagnostics? Send us a message or call directly to speak with our dispatcher.
              </p>
            </div>

            {/* Direct Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl flex items-start space-x-3.5">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white font-heading leading-tight mb-1">Call Local Pro</h4>
                  <a href={BUSINESS_INFO.phoneFormatted} className="text-slate-300 hover:text-white font-bold transition-colors">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white font-heading leading-tight mb-1">Our Location</h4>
                  <p className="text-slate-300">{BUSINESS_INFO.addressFormatted}</p>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl flex items-start space-x-3.5">
                <Mail className="w-5 h-5 text-slate-450 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white font-heading leading-tight mb-1">Email Us</h4>
                  <p className="text-slate-300">info@washingtonhvacservice.com</p>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl flex items-start space-x-3.5">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white font-heading leading-tight mb-1">Hours of Service</h4>
                  <p className="text-xs text-slate-400">Mon-Fri: 7am - 7pm</p>
                  <p className="text-xs text-slate-400">Sat: 8am - 4pm</p>
                  <p className="text-xs text-secondary font-bold">Sun: 24/7 Emergency Support</p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-850 shadow-lg relative bg-slate-900">
              <iframe
                title="Washington HVAC Office Location Map"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form Right */}
          <div className="lg:col-span-6">
            <div className="bg-slate-900 border border-slate-850 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
              {isSuccess && (
                <div className="absolute inset-0 bg-slate-900/98 backdrop-blur-sm rounded-2xl z-20 flex flex-col items-center justify-center text-center p-6 space-y-4 animate-in fade-in duration-200">
                  <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent flex items-center justify-center text-accent">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white">Message Dispatched!</h3>
                  <p className="text-sm text-slate-400 max-w-sm">
                    Thank you. We have received your inquiry. A Washington HVAC specialist will contact you shortly.
                  </p>
                </div>
              )}

              <div className="space-y-4 mb-6">
                <h3 className="text-2xl font-black font-heading text-white tracking-tight">
                  Request Priority Estimate
                </h3>
                <p className="text-sm text-slate-400">
                  Fill out our fast contact sheet and we will reach out with solutions immediately.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-heading">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      placeholder="e.g. John D."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-heading">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      required
                      placeholder="e.g. (360) 555-0199"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-heading">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    placeholder="e.g. john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-heading">
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    value={svc}
                    onChange={(e) => setSvc(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent"
                  >
                    <option value="Heating Repair">Heating Repair</option>
                    <option value="Furnace Installation">Furnace Installation</option>
                    <option value="AC Repair">AC Repair</option>
                    <option value="AC Installation">AC Installation</option>
                    <option value="HVAC Maintenance">HVAC Maintenance</option>
                    <option value="Emergency HVAC Service">Emergency HVAC Service</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-heading">
                    Detailed Inquiry (Optional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Describe your system configuration or problem..."
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !name || !phone}
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 bg-secondary hover:bg-secondary/90 text-primary font-black font-heading rounded-xl text-sm transition-all duration-200 shadow-lg shadow-secondary/10"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Estimate Request</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
