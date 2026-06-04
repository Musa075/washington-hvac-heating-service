"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, X, Hammer, Shield, Star, Clock, ChevronDown, Flame, Wind, Snowflake, Wrench, ShieldAlert } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    {
      name: "Heating Repair",
      description: "Fast diagnostics and certified repairs for all heating systems.",
      href: "/services/heating-repair",
      icon: <Flame className="w-4 h-4 text-secondary" />,
    },
    {
      name: "Furnace Installation",
      description: "High-efficiency furnace replacements sized correctly for your home.",
      href: "/services/furnace-installation",
      icon: <Flame className="w-4 h-4 text-secondary fill-current" />,
    },
    {
      name: "AC Repair",
      description: "Expert troubleshooting for coolant leaks, compressors, and coils.",
      href: "/services/ac-repair",
      icon: <Wind className="w-4 h-4 text-accent" />,
    },
    {
      name: "AC Installation",
      description: "Modern, high-efficiency cooling systems customized for your comfort.",
      href: "/services/ac-installation",
      icon: <Snowflake className="w-4 h-4 text-accent" />,
    },
    {
      name: "HVAC Maintenance",
      description: "Preventative tune-ups that extend system lifespan and save energy.",
      href: "/services/hvac-maintenance",
      icon: <Wrench className="w-4 h-4 text-slate-400" />,
    },
    {
      name: "Emergency HVAC Service",
      description: "On-call response when your heating or cooling system fails.",
      href: "/services/emergency-hvac",
      icon: <ShieldAlert className="w-4 h-4 text-secondary" />,
    },
  ];

  return (
    <>
      {/* Top bar with trust indicators */}
      <div className="bg-primary text-white text-xs py-2 px-4 border-b border-white/10 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-heading">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-accent">
              <Star className="w-3.5 h-3.5 fill-current mr-1 text-secondary" />
              5.0 Star Rated Local Expert
            </span>
            <span className="flex items-center text-slate-300">
              <Shield className="w-3.5 h-3.5 mr-1" />
              Licensed, Bonded & Insured
            </span>
            <span className="flex items-center text-secondary">
              <Clock className="w-3.5 h-3.5 mr-1" />
              Emergency Services Available
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-slate-300">Serving Orting & Surrounding Cities</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-primary/95 backdrop-blur-md shadow-lg border-b border-slate-800/80 py-3"
            : "bg-primary py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex flex-col group">
              <span className="text-xl sm:text-2xl font-black font-heading text-white tracking-tight flex items-center">
                WASHINGTON<span className="text-secondary ml-1 group-hover:text-accent transition-colors duration-200">HVAC</span>
              </span>
              <span className="text-[10px] text-accent font-bold tracking-widest font-heading">
                HEATING & COOLING SERVICE
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                if (link.name === "Services") {
                  return (
                    <div key={link.name} className="relative group py-2">
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors duration-200" />
                      </Link>
                      
                      {/* Dropdown Menu */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-out z-50">
                        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 overflow-hidden">
                          {services.map((svc) => (
                            <Link
                              key={svc.name}
                              href={svc.href}
                              className="flex items-start space-x-3 p-2.5 rounded-lg hover:bg-slate-850 transition-colors"
                            >
                              <div className="w-8 h-8 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-center flex-shrink-0 text-accent">
                                {svc.icon}
                              </div>
                              <div className="text-left">
                                <p className="text-xs font-bold text-white leading-none">{svc.name}</p>
                                <p className="text-[10px] text-slate-400 mt-1 leading-snug line-clamp-2">
                                  {svc.description}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* CTAs */}
            <div className="hidden lg:flex items-center space-x-6">
              <a
                href={BUSINESS_INFO.phoneFormatted}
                className="flex items-center space-x-2 text-white hover:text-secondary transition-colors duration-200 group"
              >
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:bg-secondary group-hover:border-secondary transition-all duration-200">
                  <Phone className="w-4 h-4 text-secondary group-hover:text-primary fill-current" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">
                    Call Local Pro
                  </p>
                  <p className="text-sm font-bold font-heading">{BUSINESS_INFO.phone}</p>
                </div>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-bold font-heading text-primary bg-secondary hover:bg-secondary/90 transition-all duration-200 shadow-md shadow-secondary/10 hover:shadow-secondary/20 hover:scale-[1.02]"
              >
                Request Service
              </Link>
            </div>

            {/* Mobile Hamburger Trigger */}
            <div className="flex md:hidden items-center space-x-4">
              <a
                href={BUSINESS_INFO.phoneFormatted}
                className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-secondary transition-colors"
                aria-label="Call Business"
              >
                <Phone className="w-5 h-5 text-secondary" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-slate-700 transition-colors text-white"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="md:hidden fixed inset-0 top-[73px] sm:top-[109px] z-50 bg-primary/98 backdrop-blur-lg border-t border-slate-800 overflow-y-auto">
            <div className="flex flex-col p-6 space-y-6 pb-20">
              {navLinks.map((link) => {
                if (link.name === "Services") {
                  return (
                    <div key={link.name} className="flex flex-col space-y-2">
                      <div className="flex items-center justify-between">
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="text-lg font-bold text-slate-300 hover:text-white transition-colors duration-200"
                        >
                          {link.name}
                        </Link>
                        <button
                          onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                          className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white"
                          aria-label="Toggle Services Submenu"
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      
                      {/* Mobile Dropdown Sub-menu */}
                      {mobileServicesOpen && (
                        <div className="pl-4 border-l border-slate-800 flex flex-col space-y-3 mt-1">
                          {services.map((svc) => (
                            <Link
                              key={svc.name}
                              href={svc.href}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center space-x-3 text-sm font-semibold text-slate-400 hover:text-white transition-colors duration-200"
                            >
                              <div className="w-6 h-6 rounded bg-slate-900 border border-slate-850 flex items-center justify-center flex-shrink-0">
                                {svc.icon}
                              </div>
                              <span>{svc.name}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-bold text-slate-300 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                );
              })}
              <hr className="border-slate-800" />
              <div className="flex flex-col space-y-4">
                <a
                  href={BUSINESS_INFO.phoneFormatted}
                  className="flex items-center justify-center space-x-3 w-full py-4 rounded-xl bg-slate-850 border border-slate-800 text-white font-bold font-heading hover:bg-slate-800"
                >
                  <Phone className="w-5 h-5 text-secondary fill-current" />
                  <span>Call {BUSINESS_INFO.phone}</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-full py-4 rounded-xl bg-secondary text-primary font-bold font-heading hover:bg-secondary/90 shadow-lg shadow-secondary/15"
                >
                  Request Service Free
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
