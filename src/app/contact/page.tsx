import { generateMetadata } from "@/lib/seo";
import { Phone, MapPin, Mail, Clock } from "lucide-react";
import MultiStepForm from "@/components/forms/MultiStepForm";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "Contact Us & Request Free Estimate | Orting WA",
  description: "Get in touch with Washington HVAC Heating Service. Phone (360) 323-1444, address 134 Washington Ave SE, Orting WA. Request online estimates, 24/7 service.",
  path: "/contact",
});

export default function ContactPage() {
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2716.090565447466!2d-122.2029093!3d47.0972952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5490e3004c08a285%3A0x34645fba802676d5!2sWashington%20HVAC%20Heating%20Service!5e0!3m2!1sen!2s!4v1780553545839!5m2!1sen!2s";

  return (
    <div className="bg-primary text-white">
      {/* Subpage Header */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-contact.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            Contact Our Orting Office
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Need diagnostics or system sizing quotes? Complete our multi-step form below to request a callback, or dial direct to reach a specialist.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Multi-step form Left */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                Request Free Estimate Online
              </h2>
              <p className="text-slate-350 text-sm leading-relaxed">
                Take a minute to fill out our interactive estimator. By specifying your comfort issue and city location, we prepare the correct equipment parameters to solve your request on our first contact.
              </p>
            </div>
            
            <MultiStepForm />
          </div>

          {/* Details & Map Right */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">Business Location & Hours</h3>
              
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start space-x-3.5">
                  <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Call Directly</p>
                    <a href={BUSINESS_INFO.phoneFormatted} className="font-bold text-white hover:text-secondary transition-colors">
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Our Address</p>
                    <p>{BUSINESS_INFO.addressFormatted}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-5 h-5 text-slate-450 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Email Address</p>
                    <p>info@washingtonhvacservice.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Operating Hours</p>
                    <p className="text-xs">Mon - Fri: 7:00 AM - 7:00 PM</p>
                    <p className="text-xs">Sat: 8:00 AM - 4:00 PM</p>
                    <p className="text-xs text-secondary font-bold">Sun: 24/7 Emergency Dispatch</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full h-80 rounded-2xl overflow-hidden border border-slate-850 shadow-lg relative bg-slate-900">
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
        </div>
      </section>
    </div>
  );
}
