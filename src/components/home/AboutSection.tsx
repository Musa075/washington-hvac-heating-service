import Link from "next/link";
import { ShieldCheck, Heart, UserCheck, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";

export default function AboutSection() {
  const stats = [
    { value: "100%", label: "Satisfaction Guarantee" },
    { value: "48+", label: "5-Star Local Reviews" },
    { value: "24/7", label: "Emergency Availability" },
    { value: "Same-Day", label: "Priority Repair Options" },
  ];

  return (
    <section className="bg-slate-950 py-20 border-b border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Left */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-accent to-secondary rounded-2xl blur-lg opacity-25" />
            <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-accent font-heading">
                About Our Company
              </span>
              <h3 className="text-2xl font-black font-heading text-white tracking-tight leading-tight">
                Serving Orting & Pierce County With Pride
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Washington HVAC Heating Service was founded on a simple premise: home comfort shouldn't come with high-pressure sales pitches or hidden fees. As local Orting residents, we understand the local climate, housing architecture, and heating/cooling needs of our community.
              </p>
              
              <div className="space-y-3.5">
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-300">
                    <span className="font-bold text-white">Fully Bonded & Insured:</span> Rest easy knowing your home and property are 100% protected.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <UserCheck className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-300">
                    <span className="font-bold text-white">NATE Certified Professionals:</span> Expert diagnostics on all makes and models.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <Heart className="w-5 h-5 text-secondary fill-current flex-shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-300">
                    <span className="font-bold text-white">Community First:</span> Dedicated sponsors of local youth sports and community drives.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Right */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase tracking-widest text-secondary font-heading">
                Dedicated Comfort Specialists
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight leading-tight">
                Keeping Orting Families Comfortable Year-Round
              </h2>
              <p className="text-slate-450 text-sm sm:text-base leading-relaxed">
                Whether you live in the heart of Orting, near the Puyallup River, or in one of our surrounding communities like Graham or Bonney Lake, we are committed to providing you with fast response times and expert solutions. We diagnose systems thoroughly before recommending repairs or replacements, ensuring you only pay for what you actually need.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-850 p-4 rounded-xl text-center space-y-1 hover:border-slate-800 transition-colors"
                >
                  <p className="text-2xl font-black font-heading text-white tracking-tight leading-none text-glow-cyan">
                    {item.value}
                  </p>
                  <p className="text-[10px] text-slate-450 uppercase font-bold tracking-wider leading-tight">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-4 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-bold font-heading text-primary bg-secondary hover:bg-secondary/90 transition-all duration-200"
              >
                Read Our Story
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-bold font-heading text-white bg-slate-900 hover:bg-slate-850 border border-slate-800 transition-all duration-200"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
