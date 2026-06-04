import { generateMetadata } from "@/lib/seo";
import { Flame, Star, ShieldCheck, CheckCircle } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "Furnace Installation & Heating Replacements | Orting WA",
  description: "Get a free estimate on brand new high-efficiency furnace installations and heat pump conversions in Orting, Puyallup, and Pierce County. Honest upfront pricing.",
  path: "/services/furnace-installation",
});

export default function FurnaceInstallationPage() {
  const steps = [
    { title: "Manual J Load Calculation", text: "We measure your home's square footage, window locations, and insulation levels to size your heating system perfectly." },
    { title: "Brand Recommendation", text: "We compare top-performing, high-efficiency gas furnaces and heat pumps matching your comfort goals and budget." },
    { title: "Permit & Code Handling", text: "We pull all local municipal installation permits and schedule required safety inspections on your behalf." },
    { title: "System Commissioning", text: "Our technicians run extensive line pressure tests, combustion checks, and airflow settings to verify maximum efficiency." },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Hero Subheader */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-furnace-installation.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-secondary font-heading flex items-center justify-center gap-1.5">
            <Flame className="w-4.5 h-4.5 fill-current" />
            Free System Estimate Included
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            Furnace Installation & Replacements
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Upgrade your home's comfort and cut utility bills with our premium, high-efficiency heating systems. Professionally sized and custom-fitted by local NATE-certified experts.
          </p>
        </div>
      </section>

      {/* Main Content Details */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Left */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                High-Efficiency Heating Engineered for Lower Bills
              </h2>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                If your furnace is over 12-15 years old, constantly breaks down, or causes spiking monthly heating bills, it's time to consider a modern replacement. Modern gas furnaces feature Annual Fuel Utilization Efficiency (AFUE) ratings up to 96%+, meaning nearly all of the energy paid for goes directly into heating your living space. We handle complete new system conversions, heat pump integrations, and standard replacements.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">Our 4-Step Installation Process:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {steps.map((step, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-850 p-5 rounded-xl space-y-2">
                    <h4 className="text-sm font-bold text-accent font-heading flex items-center">
                      <CheckCircle className="w-4.5 h-4.5 mr-2" />
                      {step.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Callout box Right */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-855 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl sticky top-24">
              <h3 className="text-xl font-bold font-heading text-white">Claim Your Installation Perks</h3>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start">
                  <Star className="w-5 h-5 text-secondary fill-current flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Free Estimates:</span> No-obligation consultation and system design layout.</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Full Permits Handled:</span> Compliance with all Washington State electrical & safety codes.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Warranty Safeguard:</span> 10-year parts & equipment manufacturer warranty included.</span>
                </li>
              </ul>

              <hr className="border-slate-800" />

              <div className="flex flex-col space-y-3">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-black font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors text-center"
                >
                  <span>Book Free Estimate Consultation</span>
                </Link>
                <a
                  href={BUSINESS_INFO.phoneFormatted}
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-bold font-heading text-white bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors text-center"
                >
                  <span>Speak With Installation Pro</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
