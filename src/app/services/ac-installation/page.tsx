import { generateMetadata } from "@/lib/seo";
import { Snowflake, Star, ShieldCheck, CheckCircle } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "Air Conditioning Installation & Mini-Splits | Orting WA",
  description: "Get a free estimate on new high-efficiency central air conditioning and ductless mini-split systems in Orting, Puyallup, and Bonney Lake. Professional sizing.",
  path: "/services/ac-installation",
});

export default function ACInstallationPage() {
  const systemTypes = [
    { title: "Central Air Conditioning", text: "Integrates directly with your existing heating furnace ductwork. Standard option for uniform, whole-house cooling." },
    { title: "Ductless Mini-Splits", text: "No ducts required. Wall-mounted units allow independent zoning control for individual rooms, highly energy efficient." },
    { title: "Hybrid Heat Pumps", text: "Provides both heating in winter and cooling in summer. A highly versatile option that lowers carbon footprints." },
    { title: "Zone Control Add-ons", text: "Dampers installed in ducts allow customized temperatures for different sections of the house, reducing waste." },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Hero Subheader */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-ac-installation.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[90px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-accent font-heading flex items-center justify-center gap-1.5">
            <Snowflake className="w-4.5 h-4.5 animate-spin" style={{ animationDuration: "10s" }} />
            Free Estimate & Sizing Consultation
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            AC Installation & Replacements
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Beat the summer heat. We install premium, high-efficiency central cooling systems and zoned ductless mini-splits customized to keep your home refreshingly cool.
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
                Premium Cooling Systems Tailored to Your Space
              </h2>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                An air conditioning system shouldn't just be plugged in; it must be engineered. A cooling unit that is too small won't cool your home during hot spells, while a system that is too large cycles on and off too quickly, leaving high humidity behind. We run full heat gain load calculations to match the precise SEER rating and ton rating for your property, ensuring maximum comfort and energy efficiency.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">Cooling Systems We Custom-Install:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {systemTypes.map((type, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-850 p-5 rounded-xl space-y-2">
                    <h4 className="text-sm font-bold text-accent font-heading flex items-center">
                      <CheckCircle className="w-4.5 h-4.5 mr-2" />
                      {type.title}
                    </h4>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{type.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Callout box Right */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-855 p-6 sm:p-8 rounded-2xl space-y-6 shadow-xl sticky top-24">
              <h3 className="text-xl font-bold font-heading text-white">Book Your Cooling Evaluation</h3>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start">
                  <Star className="w-5 h-5 text-secondary fill-current flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Free Estimates:</span> Free consultation on mini-splits and central AC systems.</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Clean Installation:</span> Technicians respect your walls, flooring, and property.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mr-3 mt-0.5" />
                  <span><span className="font-bold text-white">Warranty Guarantee:</span> Complete parts & compressor coverage.</span>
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
                  <span>Speak With AC Specialist</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
