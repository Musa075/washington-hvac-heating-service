import { generateMetadata } from "@/lib/seo";
import { MapPin, CheckCircle } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO, getBreadcrumbSchema } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "HVAC Contractor in Bonney Lake, WA | Washington HVAC",
  description: "Certified heating & air conditioning services in Bonney Lake, WA. Furnace repair, AC installation, heat pump replacements, and seasonal checkups. Honest rates.",
  path: "/service-areas/bonney-lake",
});

export default function BonneyLakeAreaPage() {
  const city = "Bonney Lake";
  const landmark = "Lake Tapps shore and the Bonney Lake plateau shopping centers";
  
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Service Areas", item: "/service-areas" },
    { name: city, item: `/service-areas/bonney-lake` },
  ]);

  return (
    <div className="bg-primary text-white">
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
            Plateau Heating & Cooling Experts
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            HVAC Services in {city}, WA
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Protecting Bonney Lake homeowners from high winds and cold winters with reliable furnace repairs and energy-efficient heat pump installations.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                Furnace & Air Conditioning for Plateau Homes
              </h2>
              <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                Bonney Lake homes on the plateau face strong winds and freezing temperatures. We specialize in robust, high-efficiency heating systems like hybrid heat pumps that keep your temperatures steady without overloading your electricity system. We also serve neighborhoods around {landmark} with same-day AC repair checks during summer.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">HVAC Work Provided in Bonney Lake:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Furnace Diagnostics & System Repairs</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>High-Efficiency Heat Pump Installations</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Air Conditioning Seasonal Maintenance</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Ductless System Zoning Setup</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Booking Callout */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-855 p-6 sm:p-8 rounded-2xl space-y-6 sticky top-24">
              <h3 className="text-xl font-bold font-heading text-white">Book Bonney Lake HVAC Service</h3>
              <p className="text-xs text-slate-400">
                Upfront quotes and NATE certified technicians ready to help.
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
                  <span>Request online check</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
