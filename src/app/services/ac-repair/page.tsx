import { generateMetadata } from "@/lib/seo";
import { Wind, Star, ShieldCheck, CheckCircle } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "Air Conditioning Repair & AC Diagnostics | Orting WA",
  description: "Prompt residential air conditioning repair in Orting, Puyallup, and Pierce County. We fix refrigerant leaks, bad capacitors, and blown fan motors with flat-rate quotes.",
  path: "/services/ac-repair",
});

export default function ACRepairPage() {
  const commonIssues = [
    { title: "Low Refrigerant (Freon)", text: "Indicators include ice formation on coils or blowing lukewarm air. We leak-test lines and recharge coolant safely." },
    { title: "Failing Capacitor", text: "The outside compressor hums but the fan doesn't spin. We stock common capacitors to fix this instantly." },
    { title: "Frozen Evaporator Coils", text: "Restricted airflow from dirty filters or blower problems causes moisture to freeze. We defrost and resolve it." },
    { title: "Clogged Condensate Line", text: "Moisture backup causes system shut-off or home water damage. We flush and clean out drainage channels." },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Hero Subheader */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-ac-repair.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[90px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-accent font-heading flex items-center justify-center gap-1.5">
            <Wind className="w-4.5 h-4.5" />
            Priority Cooling Dispatch
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            Air Conditioning Repair in Orting, WA
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Restoring cooling comfort to Washington homes. Our certified HVAC professionals troubleshoot condenser units, compressors, and blowers with upfront flat-rates.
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
                AC Diagnostics & Repair Specialists
              </h2>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                While Washington is famous for cool weather, summer heatwaves require fully functioning air conditioning. When your AC system stops blowing cold air, starts leaking water, or cycles on and off repeatedly, our team responds quickly. We perform complete electrical testing, coil evaluations, and motor checking to pinpoint the exact failure and repair it using quality replacement components.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">Common Cooling System Issues We Resolve:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {commonIssues.map((issue, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-850 p-5 rounded-xl space-y-2">
                    <h4 className="text-sm font-bold text-accent font-heading flex items-center">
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
              <h3 className="text-xl font-bold font-heading text-white">Why Choose Our AC Technicians?</h3>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start">
                  <Star className="w-5 h-5 text-secondary fill-current flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Fast Local Dispatch:</span> Active service trucks in Orting, Puyallup, and Graham.</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Guaranteed Rates:</span> Written quote before any repair is performed.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Stocked Trucks:</span> Most capacitors, relays, and switches fixed on the spot.</span>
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
                  <span>Request Online Repair</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
