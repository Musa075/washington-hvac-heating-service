import { Phone, CalendarDays } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";
import Link from "next/link";

export default function PromotionalBanner() {
  return (
    <section className="bg-slate-950 py-16 border-b border-slate-900 relative overflow-hidden">
      {/* Decorative side accent blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="space-y-3">
          <span className="inline-flex items-center bg-secondary/15 border border-secondary/25 px-3 py-1 rounded text-xs font-black text-secondary uppercase tracking-widest font-heading">
            Emergency HVAC Dispatch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight leading-tight">
            Need Same-Day HVAC Service Today?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Our priority repair technicians are fully stocked and active in Orting and nearby cities. Call now to lock in your appointment window!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 max-w-md mx-auto">
          <a
            href={BUSINESS_INFO.phoneFormatted}
            className="flex-1 inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-xl font-black font-heading text-primary bg-secondary hover:bg-secondary/90 transition-all duration-200 shadow-xl shadow-secondary/10 active:scale-[0.99]"
          >
            <Phone className="w-5 h-5 fill-current animate-bounce" />
            <span>Call (360) 323-1444</span>
          </a>

          <Link
            href="/contact"
            className="flex-1 inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-xl font-bold font-heading text-white bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 transition-colors active:scale-[0.99]"
          >
            <CalendarDays className="w-5 h-5 text-accent" />
            <span>Book Online Free</span>
          </Link>
        </div>

        <p className="text-xs text-slate-500">
          *No emergency service dispatch upcharges during standard business hours. Satisfaction guaranteed.
        </p>
      </div>
    </section>
  );
}
