import { generateMetadata } from "@/lib/seo";
import { Star, ShieldCheck, Heart, Award } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "About Our Company",
  description: "Learn about Washington HVAC Heating Service. Locally owned, family-friendly HVAC professionals serving Orting, Puyallup, and Pierce County with integrity.",
  path: "/about",
});

export default function AboutPage() {
  const values = [
    {
      title: "Honest Upfront Rates",
      description: "We give you a complete flat-rate estimate in writing before any repairs begin. No hidden fees.",
      icon: <Award className="w-5 h-5 text-secondary" />,
    },
    {
      title: "Local Expertise",
      description: "Based in Orting, WA, we understand local building codes and specific seasonal heating/cooling needs.",
      icon: <Star className="w-5 h-5 text-accent" />,
    },
    {
      title: "Client Safety First",
      description: "All technicians are NATE-certified, background-checked, drug-tested, and fully licensed & bonded.",
      icon: <ShieldCheck className="w-5 h-5 text-accent" />,
    },
    {
      title: "Community Care",
      description: "We are active in local Pierce County charities, supporting local schools, events, and youth sports.",
      icon: <Heart className="w-5 h-5 text-secondary fill-current" />,
    },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Subpage Header */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-about.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            About Our Company
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Locally owned, community-focused, and committed to delivering the highest standard of heating & cooling comfort.
          </p>
        </div>
      </section>

      {/* Main Story Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
              The Washington HVAC Standard of Excellence
            </h2>
            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              Founded in Orting, Washington HVAC Heating Service was created to fill a major gap in the local home services market. We noticed that many local homeowners struggled to find reliable, professional heating & air technicians who offered honest rates without high-pressure sales techniques.
            </p>
            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              We decided to do things differently. By focusing on technician certification (NATE), detailed troubleshooting diagnostics, and written flat-rate estimates, we build long-term relationships with our neighbors. When you call us, you receive a local professional committed to solving your comfort needs correctly the first time.
            </p>
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-850 space-y-3">
              <p className="text-sm font-bold text-white leading-relaxed">
                "Our mission is to ensure every family in Orting and Pierce County has access to fast, reliable, and honestly priced heating and air services."
              </p>
              <p className="text-xs text-secondary font-bold font-heading">— The Washington HVAC Founders</p>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl space-y-6">
            <h3 className="text-xl font-bold font-heading text-white">Our Service Promises</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent font-bold font-heading">01</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">On-Time Arrival</h4>
                  <p className="text-xs text-slate-400">We respect your schedule and send text updates when our technician is on the way.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0">
                  <span className="text-secondary font-bold font-heading">02</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Red-Carpet Home Care</h4>
                  <p className="text-xs text-slate-400">Our NATE technicians use protective shoe covers and tidy the workspace completely before leaving.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent font-bold font-heading">03</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">No-Surprise Guarantee</h4>
                  <p className="text-xs text-slate-400">The price on your estimate is the price you pay. We don't perform work without authorization.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-slate-900 py-20 border-t border-slate-805">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-black uppercase tracking-widest text-accent font-heading">
              Our Core Pillars
            </h2>
            <h3 className="text-3xl font-black font-heading text-white tracking-tight leading-tight">
              Values That Drive Our Comfort Team
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-850 p-6 rounded-xl space-y-4 hover:border-slate-800 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
                  {val.icon}
                </div>
                <h4 className="text-base font-bold font-heading text-white tracking-tight">
                  {val.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center bg-slate-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-secondary/5 blur-[80px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <h2 className="text-3xl font-black font-heading text-white tracking-tight leading-tight">
            Ready to Experience the Washington HVAC Difference?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Get in touch with our friendly Orting team to book a diagnostics call or a free system estimate today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-bold font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors"
            >
              Request Free Estimate
            </Link>
            <a
              href={BUSINESS_INFO.phoneFormatted}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-bold font-heading text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
