import { generateMetadata } from "@/lib/seo";
import { Flame, Star, ShieldCheck, CheckCircle } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "Heating Repair & Furnace Diagnostics | Orting WA",
  description: "Affordable heating repair and furnace diagnostics in Orting, Puyallup, and Bonney Lake. Fast same-day service, licensed techs, upfront rates.",
  path: "/services/heating-repair",
});

export default function HeatingRepairPage() {
  const commonIssues = [
    { title: "Blower Motor Fails", text: "Fan doesn't blow warm air or makes grinding noises. We inspect pulleys and swap out failing blower motors." },
    { title: "Furnace Blowing Cold", text: "Caused by pilot light outages, gas valve problems, or dirty flame sensors. We run deep ignition checks." },
    { title: "Frequent System Cycling", text: "Thermostat cycles the heat on and off constantly. Indicates restricted airflow or failing thermal limit switches." },
    { title: "Heat Pump Not Heating", text: "Defrost board issues or low refrigerant levels block warm heat pump cycles. We fix all heat pump models." },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Hero Subheader */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-heating-repair.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-secondary font-heading flex items-center justify-center gap-1.5">
            <Flame className="w-4.5 h-4.5" />
            Same-Day Dispatch Available
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            Heating Repair in Orting, WA
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Don't freeze in the cold. Our certified HVAC specialists diagnostic and repair all gas furnaces, heat pumps, and ductless heating systems with transparent upfront flat-rates.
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
                Furnace & Heat Pump Repairs Done Right
              </h2>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                When temperatures plunge in Washington, a working heating system is essential for your family's safety and comfort. We respond quickly to requests in Orting and surrounding cities, arriving with fully stocked service trucks containing common replacement parts like capacitors, limit switches, and flame sensors to resolve repairs on our first visit.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">Common Heating System Warning Signs:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {commonIssues.map((issue, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-850 p-5 rounded-xl space-y-2">
                    <h4 className="text-sm font-bold text-secondary font-heading flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {issue.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{issue.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Callout box Right */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-855 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl sticky top-24">
              <h3 className="text-xl font-bold font-heading text-white">Why Call Us for Heating Repair?</h3>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start">
                  <Star className="w-5 h-5 text-secondary fill-current flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">5.0 Star Rated Experts:</span> Highly reviewed heating professionals in Orting.</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Licensed & Insured:</span> WA contractor status WASHHHS*812L9.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">NATE Certified:</span> Ongoing training for advanced diagnostics.</span>
                </li>
              </ul>

              <hr className="border-slate-800" />

              <div className="flex flex-col space-y-3">
                <a
                  href={BUSINESS_INFO.phoneFormatted}
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-black font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors text-center"
                >
                  <span>Call {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-bold font-heading text-white bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors text-center"
                >
                  <span>Request Online Booking</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
