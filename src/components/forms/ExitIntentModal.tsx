"use client";

import { useState, useEffect } from "react";
import { X, Gift, Phone, Check } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";

export default function ExitIntentModal() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [phoneInput, setPhoneInput] = useState("");
  const [nameInput, setNameInput] = useState("");

  useEffect(() => {
    // Check if user has already dismissed or completed this modal in local storage
    const dismissed = localStorage.getItem("exit_intent_dismissed");
    if (dismissed === "true") {
      setIsDismissed(true);
      return;
    }

    // 1. Desktop Exit Intent (Mouse leaves window)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 50) {
        triggerModal();
      }
    };

    // 2. Mobile Exit Fallback (Scroll depth or time delay)
    const handleScroll = () => {
      const scrollPercent =
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercent > 60) {
        triggerModal();
      }
    };

    const timer = setTimeout(() => {
      triggerModal();
    }, 45000); // 45 seconds idle fallback

    const triggerModal = () => {
      setIsVisible(true);
      window.removeEventListener("mouseout", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
    };

    window.addEventListener("mouseout", handleMouseLeave);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mouseout", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    localStorage.setItem("exit_intent_dismissed", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput || !nameInput) return;

    setIsSubmitted(true);
    setTimeout(() => {
      handleDismiss();
    }, 3000);
  };

  if (isDismissed || !isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-primary/80 backdrop-blur-sm transition-opacity"
        onClick={handleDismiss}
      />

      {/* Modal Content */}
      <div className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent flex items-center justify-center mx-auto text-accent">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-heading text-white">Coupon Claimed!</h3>
            <p className="text-sm text-slate-350">
              We have locked in your **$50 Discount**. A local HVAC coordinator will contact you shortly to schedule your service.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 text-secondary">
              <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center border border-secondary/30">
                <Gift className="w-5 h-5 text-secondary" />
              </div>
              <span className="text-xs font-black uppercase tracking-wider font-heading">
                Special Online Offer
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black font-heading text-white tracking-tight leading-tight">
                Wait! Save <span className="text-secondary">$50 On Your First Service</span>
              </h3>
              <p className="text-sm text-slate-355 leading-relaxed">
                Need repairs or maintenance? Claim your **$50 new customer voucher** now and schedule your priority appointment today.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="modal-name"
                  required
                  placeholder="e.g. John Smith"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="modal-phone"
                  required
                  placeholder="e.g. (360) 555-0199"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-secondary hover:bg-secondary/90 text-primary font-black font-heading rounded-xl text-sm transition-all duration-200 shadow-lg shadow-secondary/15 hover:scale-[1.01]"
              >
                Claim $50 Voucher & Book
              </button>
            </form>

            <div className="pt-2 text-center">
              <p className="text-xs text-slate-500">
                Or call immediately for 24/7 service:{" "}
                <a
                  href={BUSINESS_INFO.phoneFormatted}
                  className="text-white hover:text-accent font-bold transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
