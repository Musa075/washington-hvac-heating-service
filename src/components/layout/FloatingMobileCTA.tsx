import { Phone, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";
import Link from "next/link";

export default function FloatingMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-primary/95 backdrop-blur-md border-t border-slate-800 p-3 shadow-2xl flex items-center justify-between space-x-3">
      {/* Call button */}
      <a
        href={BUSINESS_INFO.phoneFormatted}
        className="flex-1 inline-flex items-center justify-center space-x-2 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white font-bold font-heading text-sm active:bg-slate-750 transition-colors shadow-lg"
      >
        <Phone className="w-4.5 h-4.5 text-secondary fill-current animate-pulse" />
        <span>Call Now</span>
      </a>

      {/* Book button */}
      <Link
        href="/contact"
        className="flex-1 inline-flex items-center justify-center space-x-2 py-3 rounded-lg bg-secondary text-primary font-bold font-heading text-sm active:bg-secondary/90 transition-colors shadow-lg shadow-secondary/10"
      >
        <Calendar className="w-4.5 h-4.5" />
        <span>Request Estimate</span>
      </Link>
    </div>
  );
}
