"use client";

import { motion } from "framer-motion";
import { Phone, Calendar, Star, Shield, Clock, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/schema";
import Link from "next/link";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section className="relative bg-primary text-white overflow-hidden pt-12 pb-24 md:py-32">
      {/* Background Gradients and SVG Grids */}
      <div className="absolute inset-0 z-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#64748B" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-1/4 right-10 w-[300px] h-[300px] rounded-full bg-secondary/15 blur-[80px] pointer-events-none z-0 animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content Left */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 sm:space-y-8"
          >
            {/* Badges/Intro */}
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-secondary animate-ping" />
              <span>Same-Day Appointments Available in Orting</span>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-[1.1] text-white">
                Trusted HVAC Services In <span className="text-glow-cyan text-accent">Orting, WA</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-2xl leading-relaxed">
                Heating, cooling, emergency repairs, brand new installations, and system maintenance delivered by Orting's premier certified HVAC professionals.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-xl text-base font-bold font-heading text-primary bg-secondary hover:bg-secondary/90 transition-all duration-200 shadow-xl shadow-secondary/10 hover:shadow-secondary/20 hover:scale-[1.02]"
              >
                <Calendar className="w-5 h-5" />
                <span>Request Free Estimate</span>
              </Link>

              <a
                href={BUSINESS_INFO.phoneFormatted}
                className="inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-xl text-base font-bold font-heading text-white bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 transition-all duration-200 group"
              >
                <Phone className="w-5 h-5 text-secondary group-hover:animate-bounce" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </a>
            </motion.div>

            {/* Value Pillars Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4 sm:gap-6 pt-4 border-t border-slate-800"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center text-accent">
                  <Star className="w-5 h-5 fill-current text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-none">5-Star Rated</p>
                  <p className="text-xs text-slate-400 mt-1">Orting's top contractor</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center text-accent">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-none">Licensed & Insured</p>
                  <p className="text-xs text-slate-400 mt-1">Contractor: WASHHHS*812L9</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center text-accent">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-none">Emergency HVAC</p>
                  <p className="text-xs text-slate-400 mt-1">24/7 Priority support</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center text-accent">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-none">Satisfaction Guarantee</p>
                  <p className="text-xs text-slate-400 mt-1">100% Honest pricing</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Side Graphic/Visual (Lg viewport) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-secondary rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-tilt" />
              
              {/* Graphic container simulating smart home dashboard */}
              <div className="relative bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-900">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-heading">
                    Smart HVAC Control
                  </span>
                  <span className="px-2 py-0.5 rounded bg-accent/25 border border-accent/30 text-[10px] text-accent font-bold uppercase tracking-wider">
                    Online
                  </span>
                </div>

                <div className="flex justify-center items-center py-6">
                  {/* Thermostat Interface */}
                  <div className="relative w-48 h-48 rounded-full border-4 border-slate-800 flex flex-col justify-center items-center bg-slate-900 shadow-inner">
                    <span className="text-slate-400 text-xs font-bold tracking-wider">TEMP</span>
                    <span className="text-6xl font-black font-heading text-white tracking-tighter">72°</span>
                    <span className="text-secondary text-xs font-bold tracking-widest mt-1">HEATING ACTIVE</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Cooling Target</p>
                    <p className="text-lg font-bold text-accent font-heading mt-1">68°F</p>
                  </div>
                  <div className="bg-slate-900/60 border border-slate-850 p-3 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Humidity</p>
                    <p className="text-lg font-bold text-slate-205 font-heading mt-1">45%</p>
                  </div>
                </div>

                <div className="text-center pt-2 text-xs text-slate-400">
                  Is your home comfort off-target? We fix it fast.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
