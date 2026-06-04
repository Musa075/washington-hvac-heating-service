import { Star, Quote, Heart } from "lucide-react";
import { getReviewSchema } from "@/lib/schema";

export default function TestimonialsSection() {
  const reviews = [
    {
      author: "Musa A.",
      location: "Orting, WA",
      reviewRating: 5,
      reviewBody: "Extremely fast heating repair when our furnace went out on a freezing Sunday. The technician was polite, explained the issue clearly, and didn't charge us emergency upcharges. Outstanding local contractor!",
      datePublished: "2026-02-18",
    },
    {
      author: "Sarah K.",
      location: "Puyallup, WA",
      reviewRating: 5,
      reviewBody: "We upgraded to a high-efficiency heat pump and central cooling system. Washington HVAC made the process seamless. Clear upfront pricing, tidy installation work, and our energy bills have already decreased.",
      datePublished: "2026-04-12",
    },
    {
      author: "David L.",
      location: "Bonney Lake, WA",
      reviewRating: 5,
      reviewBody: "Same-day service call. They diagnosed a blown capacitor on my AC within 10 minutes and had it replaced immediately. Honest technicians who don't try to upsell you what you don't need.",
      datePublished: "2026-05-02",
    },
  ];

  const schemaMarkup = getReviewSchema(reviews);

  return (
    <section className="bg-slate-900 py-20 border-b border-slate-800 relative">
      {/* Inject Review Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-accent font-heading">
            Client Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white tracking-tight leading-tight flex items-center justify-center gap-2">
            What Our Neighbors Say About Us
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            We are proud to serve Washington families with integrity. Read reviews from local homeowners who experienced our fast response times and transparent pricing.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-slate-950 border border-slate-850 hover:border-slate-800 p-6 sm:p-8 rounded-2xl relative flex flex-col justify-between hover:shadow-xl transition-all duration-200 group"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-5 group-hover:opacity-10 text-accent transition-opacity">
                <Quote className="w-12 h-12 transform rotate-180 fill-current" />
              </div>

              <div className="space-y-4">
                {/* Rating */}
                <div className="flex space-x-1">
                  {[...Array(rev.reviewRating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 text-secondary fill-current" />
                  ))}
                </div>

                {/* Review Body */}
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "{rev.reviewBody}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-slate-850 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-accent">
                  <Heart className="w-4 h-4 text-secondary fill-current" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading leading-tight">{rev.author}</h4>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold mt-0.5 tracking-wider">
                    {rev.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
