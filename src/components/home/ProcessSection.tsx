import { Calendar, Search, FileText, CheckCircle, Sun } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Schedule Service",
      description: "Book easily online or give us a quick call to select a convenient scheduling slot.",
      icon: <Calendar className="w-5 h-5 text-accent" />,
    },
    {
      num: "02",
      title: "Professional Inspection",
      description: "Our certified technician arrives on time and runs comprehensive system diagnostics.",
      icon: <Search className="w-5 h-5 text-secondary" />,
    },
    {
      num: "03",
      title: "Upfront Solution",
      description: "We explain the issue and present transparent, flat-rate pricing option paths.",
      icon: <FileText className="w-5 h-5 text-accent" />,
    },
    {
      num: "04",
      title: "Expert Execution",
      description: "We complete the approved repairs or installation efficiently using premium components.",
      icon: <CheckCircle className="w-5 h-5 text-secondary" />,
    },
    {
      num: "05",
      title: "Comfort Restored",
      description: "We test the system to ensure perfect performance and follow up to verify satisfaction.",
      icon: <Sun className="w-5 h-5 text-accent animate-spin" style={{ animationDuration: "12s" }} />,
    },
  ];

  return (
    <section className="bg-slate-900 py-20 border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-accent font-heading">
            Our Work Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight leading-tight">
            How We Get Your Home Comfort Restored
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            We've streamlined our service flow to respect your time and provide complete clarity at every stage. No surprises, no stress.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 relative">
          {/* Connector Line (visible on desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-accent/25 via-secondary/20 to-accent/25 z-0" />

          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative z-10 flex flex-col items-center text-center space-y-4 group px-2"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:border-accent group-hover:scale-105 transition-all duration-300 relative shadow-lg">
                {step.icon}
                <span className="absolute -top-2 -right-2 bg-secondary text-primary text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border border-slate-900 font-heading">
                  {step.num}
                </span>
              </div>

              {/* Title & Desc */}
              <div className="space-y-2">
                <h3 className="text-base font-bold font-heading text-white tracking-tight group-hover:text-accent transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
