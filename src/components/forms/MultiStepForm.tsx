"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, Send, Sparkles } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";

type FormData = {
  serviceType: string;
  urgency: string;
  city: string;
  name: string;
  phone: string;
  email: string;
  message: string;
};

const INITIAL_DATA: FormData = {
  serviceType: "",
  urgency: "",
  city: "",
  name: "",
  phone: "",
  email: "",
  message: "",
};

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateFields = (fields: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const nextStep = () => {
    if (step === 1 && !formData.serviceType) return;
    if (step === 2 && !formData.urgency) return;
    if (step === 3 && !formData.city) return;
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const serviceOptions = [
    { label: "Heating Repair", value: "Heating Repair" },
    { label: "Furnace Installation", value: "Furnace Installation" },
    { label: "AC Repair", value: "AC Repair" },
    { label: "AC Installation", value: "AC Installation" },
    { label: "HVAC Maintenance", value: "HVAC Maintenance" },
    { label: "Emergency HVAC Service", value: "Emergency HVAC Service" },
  ];

  const urgencyOptions = [
    { label: "Immediate Emergency (Same-Day)", value: "Emergency" },
    { label: "Within 48 Hours", value: "48 Hours" },
    { label: "Flexible (Scheduled Maintenance)", value: "Flexible" },
  ];

  const cityOptions = [
    { label: "Orting", value: "Orting" },
    { label: "Puyallup", value: "Puyallup" },
    { label: "Bonney Lake", value: "Bonney Lake" },
    { label: "Graham", value: "Graham" },
    { label: "Sumner", value: "Sumner" },
    { label: "South Hill", value: "South Hill" },
    { label: "Other Nearby Community", value: "Other" },
  ];

  const stepProgress = (step / 4) * 100;

  return (
    <div className="bg-primary/40 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl max-w-xl mx-auto backdrop-blur-sm">
      {isSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-10 space-y-6"
        >
          <div className="w-20 h-20 bg-accent/20 border border-accent rounded-full flex items-center justify-center mx-auto text-accent shadow-lg glow-cyan">
            <Check className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-black font-heading text-white tracking-tight">
              Estimate Request Submitted!
            </h3>
            <p className="text-sm text-slate-350 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-white font-semibold">{formData.name}</span>. Your request for **{formData.serviceType}** has been received. Our Orting office will contact you within **15 minutes** during normal hours.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-800 text-xs text-slate-500">
            For urgent help, dial:{" "}
            <a href={BUSINESS_INFO.phoneFormatted} className="text-secondary font-bold hover:underline">
              {BUSINESS_INFO.phone}
            </a>
          </div>
        </motion.div>
      ) : (
        <div>
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 font-heading">
              <span>Step {step} of 4</span>
              <span>{Math.round(stepProgress)}% Complete</span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
              <motion.div
                initial={{ width: "25%" }}
                animate={{ width: `${stepProgress}%` }}
                transition={{ duration: 0.3 }}
                className="bg-accent h-full shadow-lg glow-cyan"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {/* STEP 1: SERVICE TYPE */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-bold font-heading text-white flex items-center">
                    <Sparkles className="w-4 h-4 text-accent mr-2" />
                    What service do you need?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {serviceOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateFields({ serviceType: opt.value })}
                        className={`text-left p-4 rounded-xl border text-sm font-semibold transition-all duration-250 hover:scale-[1.01] ${
                          formData.serviceType === opt.value
                            ? "bg-slate-850 border-accent text-white"
                            : "bg-slate-950 border-slate-800 text-slate-450 hover:border-slate-700 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: URGENCY */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-bold font-heading text-white">
                    When would you like this scheduled?
                  </h4>
                  <div className="flex flex-col space-y-3">
                    {urgencyOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateFields({ urgency: opt.value })}
                        className={`text-left p-4 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                          formData.urgency === opt.value
                            ? "bg-slate-850 border-accent text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-755 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: LOCATION */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-bold font-heading text-white">
                    Where is the project located?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cityOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateFields({ city: opt.value })}
                        className={`text-left p-4 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                          formData.city === opt.value
                            ? "bg-slate-850 border-accent text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: CONTACT & DETAILS */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-bold font-heading text-white">
                    Enter your contact details to complete request:
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Full Name"
                        required
                        value={formData.name}
                        onChange={(e) => updateFields({ name: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-650 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        required
                        value={formData.phone}
                        onChange={(e) => updateFields({ phone: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-650 focus:outline-none focus:border-accent"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => updateFields({ email: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-650 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <textarea
                        rows={3}
                        placeholder="Describe your issue or request (optional)"
                        value={formData.message}
                        onChange={(e) => updateFields({ message: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-650 focus:outline-none focus:border-accent resize-none"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form Controls */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors py-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={
                    (step === 1 && !formData.serviceType) ||
                    (step === 2 && !formData.urgency) ||
                    (step === 3 && !formData.city)
                  }
                  className="inline-flex items-center space-x-2 py-3 px-6 bg-accent hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary font-black font-heading rounded-xl text-sm transition-all duration-200 glow-cyan/10"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.phone}
                  className="inline-flex items-center space-x-2 py-3 px-6 bg-secondary hover:bg-secondary/90 disabled:opacity-50 text-primary font-black font-heading rounded-xl text-sm transition-all duration-200 shadow-lg shadow-secondary/10"
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>Submit Request</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
