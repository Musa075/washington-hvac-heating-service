import { generateMetadata } from "@/lib/seo";
import { ShieldAlert, Star, ShieldCheck, CheckCircle } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "24/7 Emergency HVAC Service & Urgent Repair | Orting WA",
  description: "Urgent heating and cooling repair in Orting, Puyallup, and Pierce County. Available 24/7 for freezing temperatures and summer heatwaves. Flat rates.",
  path: "/services/emergency-hvac",
});

export default function EmergencyHVACPage() {
  const situations = [
    { title: "Freezing Cold / No Heat", text: "When outdoor temps freeze and your furnace shuts down, pipes are at risk of freezing. We dispatch priority technicians fast." },
    { title: "Extreme Heat / No Cooling", text: "Summer spikes endanger children, pets, and seniors. We prioritize urgent AC breakdowns to restore cooling." },
    { title: "Gas Smell / Furnace Noises", text: "Grinding, screeching, or faint gas odors near your furnace require immediate shut-off and expert safety checkups." },
    { title: "Total System Failure", text: "No fan power, unresponsive thermostat, and complete loss of airflow. We perform urgent board diagnostic overrides." },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Hero Subheader */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-emergency-hvac.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-secondary/5 blur-[90px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-secondary font-heading flex items-center justify-center gap-1.5">
            <ShieldAlert className="w-4.5 h-4.5 animate-pulse" />
            24/7 Priority Support Active
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            Emergency HVAC Service in Orting, WA
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Is your heating or cooling completely out? We are on-call 24 hours a day, 7 days a week, to restore your comfort with fast response times and transparent flat rates.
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
                Rapid Emergency Dispatch When You Need It Most
              </h2>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                When your HVAC system breaks down during extreme weather, you can't afford to wait days for a regular appointment. We maintain an active on-call rotation of certified technicians throughout Orting, Puyallup, and Bonney Lake. Our trucks are fully stocked with common universal motors, boards, valves, and switches to complete repairs on the spot.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">Situations That Require Emergency Service:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {situations.map((sit, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-850 p-5 rounded-xl space-y-2">
                    <h4 className="text-sm font-bold text-secondary font-heading flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {sit.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{sit.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Callout box Right */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-855 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl sticky top-24">
              <h3 className="text-xl font-bold font-heading text-white">On-Call Support</h3>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start">
                  <Star className="w-5 h-5 text-secondary fill-current flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">24/7 Availability:</span> Immediate dispatcher access.</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">No-Surprise Rates:</span> Same clear flat rates during critical times.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Certified Technicians:</span> Fast and safe troubleshooting.</span>
                </li>
              </ul>

              <hr className="border-slate-800" />

              <div className="flex flex-col space-y-3">
                <a
                  href={BUSINESS_INFO.phoneFormatted}
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-black font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors text-center"
                >
                  <span>Call (360) 323-1444 Now</span>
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
