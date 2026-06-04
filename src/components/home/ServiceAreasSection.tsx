"use client";

import { useState } from "react";
import { MapPin, ArrowRight, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";

type CityDetails = {
  name: string;
  slug: string;
  description: string;
  landmark: string;
  typicalNeed: string;
  stat: string;
};

const CITY_DATA: CityDetails[] = [
  {
    name: "Orting",
    slug: "orting",
    description: "Our primary service base. Nestled between the Carbon and Puyallup Rivers, Orting homes often experience high humidity and cold winter winds from Mount Rainier. We provide rapid emergency heating repairs.",
    landmark: "Puyallup River & Footpath Trail",
    typicalNeed: "Ductless Mini-Splits & Furnace Tune-ups",
    stat: "10 min response",
  },
  {
    name: "Puyallup",
    slug: "puyallup",
    description: "We serve Puyallup homeowners with fast furnace installations and AC repairs. Washington weather shifts quickly, and we ensure systems are optimized to handle both seasonal spikes and rain.",
    landmark: "Washington State Fairgrounds",
    typicalNeed: "High-Efficiency Central AC Installs",
    stat: "15 min response",
  },
  {
    name: "Bonney Lake",
    slug: "bonney-lake",
    description: "Up on the plateau, Bonney Lake homes have high exposure to winds. We specialize in robust heat pumps and furnace repairs to maintain constant temperatures.",
    landmark: "Lake Tapps Shoreline",
    typicalNeed: "Heat Pump Conversions & Smart Thermostats",
    stat: "20 min response",
  },
  {
    name: "Graham",
    slug: "graham",
    description: "Sprawling properties in Graham require customized ductwork and high-efficiency heating systems. We help local properties optimize their energy footprints.",
    landmark: "Frontier Park Recreation Area",
    typicalNeed: "Furnace System Replacements",
    stat: "25 min response",
  },
  {
    name: "Sumner",
    slug: "sumner",
    description: "Serving the historic homes and new builds of Sumner with premium maintenance plans. We keep vintage and modern heating systems working flawlessly.",
    landmark: "Historic Main Street",
    typicalNeed: "Seasonal HVAC Tune-ups & Filter Care",
    stat: "15 min response",
  },
  {
    name: "South Hill",
    slug: "south-hill",
    description: "A fast-growing residential hub. We help South Hill families install smart, energy-efficient heat pumps and perform urgent AC troubleshooting.",
    landmark: "South Hill Mall & Meridian Corridor",
    typicalNeed: "Air Conditioning Tune-ups & Repair",
    stat: "15 min response",
  },
];

export default function ServiceAreasSection() {
  const [selectedCity, setSelectedCity] = useState<CityDetails>(CITY_DATA[0]);

  return (
    <section className="bg-slate-950 py-20 border-b border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* List Left */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-black uppercase tracking-widest text-accent font-heading">
                Local Presence
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight leading-tight">
                Our Washington Service Communities
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                We provide fast response times and expert technicians throughout Orting and surrounding cities. Select a community to view local details:
              </p>
            </div>

            <div className="flex flex-col space-y-2">
              {CITY_DATA.map((city) => (
                <button
                  key={city.name}
                  onClick={() => setSelectedCity(city)}
                  className={`flex items-center justify-between p-4 rounded-xl border text-left font-bold transition-all duration-200 ${
                    selectedCity.name === city.name
                      ? "bg-slate-900 border-accent text-white"
                      : "bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800 hover:text-white"
                  }`}
                >
                  <span className="flex items-center font-heading">
                    <MapPin className={`w-4 h-4 mr-3 ${selectedCity.name === city.name ? "text-accent" : "text-slate-500"}`} />
                    {city.name}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-heading">
                    {city.stat}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Panel Right */}
          <div className="lg:col-span-7">
            <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-accent pointer-events-none">
                <MapPin className="w-48 h-48" />
              </div>

              {/* Title & Info */}
              <div className="space-y-3">
                <span className="inline-flex items-center text-xs font-bold text-secondary uppercase tracking-widest font-heading">
                  <Star className="w-3.5 h-3.5 fill-current mr-1 text-secondary" />
                  Local Support Page
                </span>
                <h3 className="text-2xl font-black font-heading text-white tracking-tight">
                  Heating & Cooling in {selectedCity.name}, WA
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{selectedCity.description}</p>
              </div>

              <hr className="border-slate-800" />

              {/* Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-heading">
                    Typical System Needed:
                  </span>
                  <p className="text-sm font-bold text-white leading-tight">
                    {selectedCity.typicalNeed}
                  </p>
                </div>

                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-heading">
                    Local Area Highlight:
                  </span>
                  <p className="text-sm font-bold text-slate-300 leading-tight">
                    Near {selectedCity.landmark}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href={`/service-areas/${selectedCity.slug}`}
                  className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-6 rounded-lg text-xs font-black uppercase tracking-wider font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors shadow-lg"
                >
                  <span>Go To {selectedCity.name} Landing Page</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-6 rounded-lg text-xs font-black uppercase tracking-wider font-heading text-white bg-slate-950 border border-slate-800 hover:border-slate-700 transition-colors"
                >
                  <span>Get {selectedCity.name} Estimate</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
