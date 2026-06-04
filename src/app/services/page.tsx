import { generateMetadata } from "@/lib/seo";
import { Flame, Wind, Wrench, Snowflake, ShieldAlert, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "Heating & Cooling Services",
  description: "Browse our complete line of residential HVAC solutions in Orting, WA. Furnace repairs, air conditioning installs, heat pumps, maintenance, and emergency services.",
  path: "/services",
});

export default function ServicesHubPage() {
  const services = [
    {
      title: "Heating Repair",
      description: "Quick troubleshooting and certified repairs for gas furnaces, heat pumps, and ductless systems. We keep your heating running safely.",
      icon: <Flame className="w-5 h-5 text-secondary" />,
      href: "/services/heating-repair",
      checks: ["Thermostat diagnostics", "Heat exchanger safety checks", "Blower motor inspection", "Ignition system repair"],
    },
    {
      title: "Furnace Installation",
      description: "High-efficiency furnace replacements sized correctly for your home's square footage, maximizing heating comfort while minimizing monthly bills.",
      icon: <Flame className="w-5 h-5 text-secondary fill-current" />,
      href: "/services/furnace-installation",
      checks: ["Custom system sizing load calc", "Energy Star compliant units", "Complete duct matching", "Manufacturer-backed warranty"],
    },
    {
      title: "AC Repair",
      description: "Fast diagnostics for coolant leaks, blown compressors, and frozen coils. We restore optimal cooling and home comfort.",
      icon: <Wind className="w-5 h-5 text-accent" />,
      href: "/services/ac-repair",
      checks: ["Refrigerant recharge", "Compressor troubleshooting", "Fan blade replacements", "Electrical relays & caps"],
    },
    {
      title: "AC Installation",
      description: "Modern, quiet, high-efficiency central air conditioners and ductless mini-splits customized to keep Pierce County summers refreshingly cool.",
      icon: <Snowflake className="w-5 h-5 text-accent" />,
      href: "/services/ac-installation",
      checks: ["Ductless mini-split options", "Zoned comfort layouts", "High SEER ratings", "Permits and inspection handling"],
    },
    {
      title: "HVAC Maintenance",
      description: "Comprehensive seasonal tune-ups that prevent breakdowns, improve indoor air quality, and safeguard your equipment investment.",
      icon: <Wrench className="w-5 h-5 text-slate-400" />,
      href: "/services/hvac-maintenance",
      checks: ["Coil cleaning", "Electrical checks", "Condensate line flush", "Filter replacement guidance"],
    },
    {
      title: "Emergency HVAC Service",
      description: "Available 24/7. When your system fails during critical cold or heat waves, our on-call priority teams restore comfort fast.",
      icon: <ShieldAlert className="w-5 h-5 text-secondary" />,
      href: "/services/emergency-hvac",
      checks: ["Priority dispatcher response", "Stocked service trucks", "Upfront flat-rate pricing", "All system brands repaired"],
    },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Subpage Header */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-services.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            Heating & Cooling Services
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Professional repair, replacement, and preventative maintenance plans keeping Washington homeowners comfortable in all seasons.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div className="space-y-5">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center">
                    {svc.icon}
                  </div>
                  <h3 className="text-xl font-bold font-heading tracking-tight text-white">
                    {svc.title}
                  </h3>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed">{svc.description}</p>

                <hr className="border-slate-850" />

                {/* Key Checks list */}
                <div className="space-y-2">
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-heading">
                    What We Include:
                  </p>
                  <ul className="space-y-2">
                    {svc.checks.map((check, idx) => (
                      <li key={idx} className="flex items-center text-xs text-slate-350">
                        <Check className="w-3.5 h-3.5 mr-2 text-accent flex-shrink-0" />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-855 flex">
                <Link
                  href={svc.href}
                  className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-lg text-xs font-bold uppercase tracking-wider font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors"
                >
                  <span>Request {svc.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
