import { generateMetadata } from "@/lib/seo";
import { Wrench, Star, ShieldCheck, CheckCircle } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "HVAC Maintenance & Furnace Tune-ups | Orting WA",
  description: "Maintain peak system performance and protect your warranties with seasonal HVAC tune-ups and furnace safety checks in Orting, Puyallup, and Pierce County.",
  path: "/services/hvac-maintenance",
});

export default function HVACMaintenancePage() {
  const points = [
    { title: "Combustion Safety Check", text: "We inspect heat exchangers for cracks and measure carbon monoxide levels to safeguard your home's air supply." },
    { title: "Electrical Calibrations", text: "We measure voltage draws, inspect contactors, tighten wiring terminals, and swap out weak capacitors." },
    { title: "Coil & Airflow Cleaning", text: "We check evaporator and condenser coils for blockages, clearing dust to restore optimal system output." },
    { title: "System Flushes", text: "We clear out condensate drainage lines and verify thermostat sensitivity targets match actual outputs." },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Hero Subheader */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-hvac-maintenance.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[90px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-accent font-heading flex items-center justify-center gap-1.5">
            <Wrench className="w-4.5 h-4.5" />
            Seasonal Preventative Maintenance
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            HVAC Maintenance in Orting, WA
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Prevent costly breakdowns, satisfy manufacturer warranty agreements, and reduce energy consumption with our NATE-certified seasonal tune-up plans.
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
                Protect Your Equipment & Lower Operating Costs
              </h2>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                Just like your car, your heating and cooling systems require regular tune-ups to perform efficiently. Dust accumulation, weak connections, and loose blower components cause systems to work harder, increasing energy consumption and accelerating wear. Our thorough 20-point maintenance check resolves these micro-issues before they turn into major mid-season system breakdowns.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">Our 20-Point Maintenance Check Includes:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {points.map((pt, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-850 p-5 rounded-xl space-y-2">
                    <h4 className="text-sm font-bold text-accent font-heading flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {pt.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{pt.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Callout box Right */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-855 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl sticky top-24">
              <h3 className="text-xl font-bold font-heading text-white">Tune-Up Benefits</h3>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start">
                  <Star className="w-5 h-5 text-secondary fill-current flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Warranty Safety:</span> Keep manufacturer parts coverage valid.</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Carbon Monoxide Check:</span> Full safety evaluation of your furnace.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Lower Bills:</span> Clean coils and filters boost operational efficiency.</span>
                </li>
              </ul>

              <hr className="border-slate-800" />

              <div className="flex flex-col space-y-3">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-black font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors text-center"
                >
                  <span>Book Seasonal Maintenance</span>
                </Link>
                <a
                  href={BUSINESS_INFO.phoneFormatted}
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-bold font-heading text-white bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors text-center"
                >
                  <span>Inquire About Maintenance Plans</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
