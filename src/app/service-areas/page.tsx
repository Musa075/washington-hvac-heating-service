import { generateMetadata } from "@/lib/seo";
import { MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "Service Areas & Local HVAC Coverage | Orting WA",
  description: "Washington HVAC Heating Service provides furnace repairs, heat pumps, and air conditioning services throughout Orting, Puyallup, Bonney Lake, Sumner, and Graham.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  const cities = [
    { name: "Orting", text: "Our home base. We provide emergency heating and cooling services near the Puyallup River.", slug: "orting" },
    { name: "Puyallup", text: "Providing Fairgrounds neighbors with high-efficiency heat pumps and AC installations.", slug: "puyallup" },
    { name: "Bonney Lake", text: "Zoned heat pumps and furnace repairs for homes high on the Bonney Lake plateau.", slug: "bonney-lake" },
    { name: "Graham", text: "Serving Graham acreage properties with expert furnace installs and system sizing.", slug: "graham" },
    { name: "Sumner", text: "Helping Sumner's historic and modern homes preserve system health with seasonal tune-ups.", slug: "sumner" },
    { name: "South Hill", text: "Fast AC troubleshooting and smart thermostat set-ups along the Meridian corridor.", slug: "south-hill" },
  ];

  return (
    <div className="bg-primary text-white">
      {/* Subpage Header */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-service-areas.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            Our Washington Service Areas
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            From our headquarters in Orting, we dispatch fully stocked service trucks daily across Pierce County. Find your city details below.
          </p>
        </div>
      </section>

      {/* Cities list grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cities.map((city) => (
            <div
              key={city.name}
              className="bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-xl font-bold font-heading tracking-tight text-white">
                  {city.name}, WA
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{city.text}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-855 flex">
                <Link
                  href={`/service-areas/${city.slug}`}
                  className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-lg text-xs font-bold uppercase tracking-wider font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors font-heading"
                >
                  <span>Explore {city.name} Services</span>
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
