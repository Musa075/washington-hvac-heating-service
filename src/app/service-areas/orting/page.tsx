import { generateMetadata } from "@/lib/seo";
import { MapPin, Star, ShieldCheck, CheckCircle } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO, getBreadcrumbSchema } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "HVAC Contractor in Orting, WA | Washington HVAC",
  description: "Certified heating & air conditioning services in Orting, WA. Furnace repair, AC installation, heat pumps, and 24/7 emergency support. Honest pricing.",
  path: "/service-areas/orting",
});

export default function OrtingAreaPage() {
  const city = "Orting";
  const landmark = "Puyallup River Trail and the historic Orting Soldier's Home";
  
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Service Areas", item: "/service-areas" },
    { name: city, item: `/service-areas/orting` },
  ]);

  return (
    <div className="bg-primary text-white">
      {/* Inject Breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />

      {/* Header */}
      <section className="relative py-20 border-b border-slate-800 bg-slate-950/60 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-accent font-heading flex items-center justify-center gap-1.5">
            <MapPin className="w-4.5 h-4.5" />
            Local Office & Base Location
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            HVAC Services in {city}, WA
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Washington HVAC Heating Service is Orting's trusted local contractor for heating, air conditioning, seasonal maintenance, and urgent 24/7 emergency repairs.
          </p>
        </div>
      </section>

      {/* SEO rich text */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                Your Go-To Heating & Air Professional in Orting
              </h2>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                As local Orting residents, our technicians spend their days serving families near the {landmark}. The weather near the Carbon and Puyallup Rivers brings chilly dampness in the winters and sudden heat spikes in the summers. We ensure Orting homes have highly optimized heating furnaces, reliable heat pumps, and energy-efficient ductless cooling systems.
              </p>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                From emergency repair calls in the middle of freezing January nights to setting up clean zoned cooling for hot July afternoons, we bring fully stocked service trucks and NATE certified expertise right to your doorstep.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">HVAC Solutions Offered in Orting:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Gas & Electric Furnace Repair</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>High-Efficiency AC Installations</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Ductless Mini-Split Zoning</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>24/7 Urgent Repair Dispatch</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Booking Callout */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-855 p-6 sm:p-8 rounded-2xl space-y-6 sticky top-24">
              <h3 className="text-xl font-bold font-heading text-white">Request Orting HVAC Service</h3>
              <p className="text-xs text-slate-400">
                Book online or call directly to lock in same-day diagnostics. No surprise fees.
              </p>
              <hr className="border-slate-800" />
              <div className="flex flex-col space-y-3">
                <a
                  href={BUSINESS_INFO.phoneFormatted}
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-black font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors text-center font-heading"
                >
                  <span>Call (360) 323-1444</span>
                </a>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center space-x-2 py-4 rounded-xl font-bold font-heading text-white bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors text-center font-heading"
                >
                  <span>Schedule Online Free</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
