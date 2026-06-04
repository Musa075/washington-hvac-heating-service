"use client";

import { motion } from "framer-motion";
import { Flame, Wind, Wrench, Snowflake, ShieldAlert, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesOverview() {
  const services = [
    {
      title: "Heating Repair",
      description: "Quick diagnostics and lasting repairs for all furnace and heat pump models. Keep the Washington cold outside.",
      icon: <Flame className="w-6 h-6 text-secondary" />,
      href: "/services/heating-repair",
    },
    {
      title: "Furnace Installation",
      description: "High-efficiency furnace replacements and new builds designed to lower utility bills and maximize heating output.",
      icon: <Flame className="w-6 h-6 text-secondary fill-current" />,
      href: "/services/furnace-installation",
    },
    {
      title: "AC Repair",
      description: "Fast response times for air conditioning breakdowns. We recharge coolant, fix compressors, and restore airflow.",
      icon: <Wind className="w-6 h-6 text-accent" />,
      href: "/services/ac-repair",
    },
    {
      title: "AC Installation",
      description: "Upgrade to energy-efficient central air conditioning or ductless mini-splits. Professionally sized and custom-fitted.",
      icon: <Snowflake className="w-6 h-6 text-accent" />,
      href: "/services/ac-installation",
    },
    {
      title: "HVAC Maintenance",
      description: "Preventative seasonal tune-ups that extend system lifespan, boost performance, and satisfy manufacturer warranty terms.",
      icon: <Wrench className="w-6 h-6 text-slate-300" />,
      href: "/services/hvac-maintenance",
    },
    {
      title: "Emergency HVAC Service",
      description: "Available 24/7. When your system fails during extreme freezing or heat, our priority technicians respond immediately.",
      icon: <ShieldAlert className="w-6 h-6 text-secondary" />,
      href: "/services/emergency-hvac",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 12 },
    },
  };

  return (
    <section className="bg-slate-950 py-20 border-b border-slate-900 relative">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-accent font-heading">
            Professional HVAC Solutions
          </h2>
          <h3 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight leading-tight">
            Heating & Cooling Services Tailored For Your Comfort
          </h3>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            From emergency repairs in freezing winters to complete high-efficiency system designs, our local technicians are certified to handle it all with honest, upfront rates.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {services.map((svc) => (
            <motion.div
              key={svc.title}
              variants={cardVariants}
              className="bg-slate-900/60 border border-slate-850 hover:border-slate-700/80 rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/5 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {svc.icon}
                </div>
                <h4 className="text-xl font-bold font-heading text-white tracking-tight group-hover:text-accent transition-colors duration-200">
                  {svc.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">{svc.description}</p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-850 flex items-center">
                <Link
                  href={svc.href}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-slate-300 hover:text-white transition-colors tracking-wider uppercase font-heading group/btn"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Central CTA */}
        <div className="text-center mt-16 pt-4">
          <p className="text-sm text-slate-450">
            Unsure what system size or repair you need?{" "}
            <Link href="/contact" className="text-secondary hover:text-secondary/90 font-bold underline transition-colors">
              Schedule an inspection online
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
