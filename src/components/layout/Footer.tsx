import Link from "next/link";
import { Phone, MapPin, Mail, Clock, Shield, Award, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "Heating Repair", href: "/services/heating-repair" },
    { name: "Furnace Installation", href: "/services/furnace-installation" },
    { name: "AC Repair", href: "/services/ac-repair" },
    { name: "AC Installation", href: "/services/ac-installation" },
    { name: "HVAC Maintenance", href: "/services/hvac-maintenance" },
    { name: "Emergency HVAC Service", href: "/services/emergency-hvac" },
  ];

  const serviceAreas = [
    { name: "Orting, WA", href: "/service-areas/orting" },
    { name: "Puyallup, WA", href: "/service-areas/puyallup" },
    { name: "Bonney Lake, WA", href: "/service-areas/bonney-lake" },
    { name: "Graham, WA", href: "/service-areas/graham" },
    { name: "Sumner, WA", href: "/service-areas/sumner" },
    { name: "South Hill, WA", href: "/service-areas/south-hill" },
  ];

  const googleMapsUrl = BUSINESS_INFO.googleMapsUrl;

  return (
    <footer className="bg-primary text-slate-300 pt-16 pb-24 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand/About Col */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col group">
              <span className="text-xl sm:text-2xl font-black font-heading text-white tracking-tight flex items-center">
                WASHINGTON<span className="text-secondary ml-1 group-hover:text-accent transition-colors duration-200">HVAC</span>
              </span>
              <span className="text-[10px] text-accent font-bold tracking-widest font-heading">
                HEATING & COOLING SERVICE
              </span>
            </Link>
            <p className="text-sm text-slate-450 leading-relaxed">
              Fast, reliable HVAC solutions that keep Washington homeowners comfortable year-round. Dedicated to providing Orting and surrounding communities with honesty, transparent pricing, and 5-star service.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-xs text-slate-450">
                <Shield className="w-4 h-4 mr-2 text-accent flex-shrink-0" />
                <span>WA Contractor License: WASHHHS*812L9</span>
              </div>
              <div className="flex items-center text-xs text-slate-450">
                <Award className="w-4 h-4 mr-2 text-secondary flex-shrink-0" />
                <span>Fully Licensed, Bonded & Insured</span>
              </div>
            </div>
          </div>

          {/* Services Col */}
          <div>
            <h3 className="text-white font-bold font-heading text-base tracking-wide mb-6 uppercase">
              Our Services
            </h3>
            <ul className="space-y-3.5 text-sm">
              {services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline transition-all duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas Col */}
          <div>
            <h3 className="text-white font-bold font-heading text-base tracking-wide mb-6 uppercase">
              Service Areas
            </h3>
            <ul className="space-y-3.5 text-sm">
              {serviceAreas.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline transition-all duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h3 className="text-white font-bold font-heading text-base tracking-wide mb-6 uppercase">
              Contact Info
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <a
                  href={BUSINESS_INFO.phoneFormatted}
                  className="flex items-center space-x-2.5 text-white hover:text-secondary transition-colors"
                >
                  <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span className="font-bold">{BUSINESS_INFO.phone}</span>
                </a>
              </li>
              <li className="flex items-start">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-2.5 text-slate-350 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span>{BUSINESS_INFO.addressFormatted}</span>
                </a>
              </li>
              <li className="flex items-start">
                <div className="flex items-start space-x-2.5">
                  <Mail className="w-4 h-4 text-slate-450 mt-0.5 flex-shrink-0" />
                  <span>info@washingtonhvacservice.com</span>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex items-start space-x-2.5 text-slate-450">
                  <Clock className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                  <div className="space-y-1 text-xs">
                    <p>Mon - Fri: 7:00 AM - 7:00 PM</p>
                    <p>Sat: 8:00 AM - 4:00 PM</p>
                    <p className="text-secondary font-semibold">Sun: 24/7 Emergency Service</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-slate-800 my-12" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-slate-500">
          <p>© {currentYear} Washington HVAC Heating Service. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-slate-450 hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-slate-450 hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
