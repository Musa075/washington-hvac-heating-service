import { Star, ShieldCheck, ThumbsUp, Users } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";

export default function TrustBar() {
  const trusts = [
    {
      icon: <Star className="w-6 h-6 text-secondary fill-current" />,
      title: `${BUSINESS_INFO.ratingValue}★ Google Rating`,
      description: `Based on ${BUSINESS_INFO.reviewCount}+ local reviews`,
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-accent" />,
      title: "Licensed & Insured",
      description: "Complete liability and worker protection",
    },
    {
      icon: <Users className="w-6 h-6 text-accent" />,
      title: "Local HVAC Experts",
      description: "Based right here in Orting, WA",
    },
    {
      icon: <ThumbsUp className="w-6 h-6 text-secondary" />,
      title: "100% Satisfaction",
      description: "Guaranteed workmanship & honest rates",
    },
  ];

  return (
    <section className="bg-slate-900 border-y border-slate-800 py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-4 items-center">
          {trusts.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-4 px-4 py-2 hover:bg-slate-850 rounded-xl transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-heading leading-tight">{item.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
