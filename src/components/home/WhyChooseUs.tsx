import { UserCheck, Tag, CalendarDays, Award, Star, HeartHandshake } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Experienced Technicians",
      description: "Our installers and repair crew are fully certified, ongoingly trained, and highly qualified to work on all heating & cooling brands.",
      icon: <UserCheck className="w-6 h-6 text-accent" />,
    },
    {
      title: "Honest Upfront Pricing",
      description: "No hidden charges, surprise service fees, or pushy sales tactics. We present all quotes in writing with clear recommendations first.",
      icon: <Tag className="w-6 h-6 text-secondary" />,
    },
    {
      title: "Fast, Flexible Scheduling",
      description: "We work around your schedule. Book online easily, receive text alerts when our technician is on the way, and get prompt arrivals.",
      icon: <CalendarDays className="w-6 h-6 text-accent" />,
    },
    {
      title: "High-Quality Equipment",
      description: "We install industry-leading, energy-efficient brands backed by full manufacturer guarantees, ensuring lower monthly utility bills.",
      icon: <Award className="w-6 h-6 text-secondary" />,
    },
    {
      title: "Reliable Workmanship",
      description: "We don't cut corners. From pipe fittings to electrical alignments, we take pride in clean installations that stand the test of time.",
      icon: <Star className="w-6 h-6 text-accent" />,
    },
    {
      title: "Customer Satisfaction Focus",
      description: "We treat your home with respect. Our technicians use shoe covers, lay drop cloths, clean up completely, and follow up to verify satisfaction.",
      icon: <HeartHandshake className="w-6 h-6 text-secondary" />,
    },
  ];

  return (
    <section className="bg-slate-900 py-20 border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Content Left */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-black uppercase tracking-widest text-accent font-heading">
              The Washington HVAC Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight leading-tight">
              Why Orting Homeowners Choose Us Year After Year
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              We know that inviting an HVAC contractor into your home requires trust. That's why we focus on delivering absolute honesty, premium hardware, and unmatched customer service. We aren't here to upsell you; we are here to restore your comfort.
            </p>
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none font-heading">
                Local Guarantee
              </p>
              <p className="text-sm font-bold text-white leading-relaxed">
                "If we don't fix it right the first time, we will return and resolve it immediately. Your peace of mind is our priority."
              </p>
              <p className="text-xs text-secondary font-bold font-heading">— Lead Operations Manager</p>
            </div>
          </div>

          {/* Points Right */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {points.map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 border border-slate-850 hover:border-slate-800 rounded-xl p-5 sm:p-6 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                    {pt.icon}
                  </div>
                  <h3 className="text-base font-bold font-heading text-white tracking-tight mb-2">
                    {pt.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{pt.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
