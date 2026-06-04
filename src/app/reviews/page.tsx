import { generateMetadata } from "@/lib/seo";
import { Star, Quote, Heart } from "lucide-react";
import Link from "next/link";
import { BUSINESS_INFO, getReviewSchema } from "@/lib/schema";

export const metadata = generateMetadata({
  title: "Customer Reviews & Testimonials | Orting WA",
  description: "Read 5-star customer reviews for Washington HVAC Heating Service. Verified testimonials from homeowners in Orting, Puyallup, and Pierce County WA.",
  path: "/reviews",
});

export default function ReviewsPage() {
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
    {
      author: "Robert T.",
      location: "Graham, WA",
      reviewRating: 5,
      reviewBody: "Our furnace was blowing cold air. The tech quickly cleaned the dirty flame sensor and adjusted the gas pressure. Took the time to show us what went wrong. Very professional service.",
      datePublished: "2026-05-18",
    },
    {
      author: "Linda M.",
      location: "Sumner, WA",
      reviewRating: 5,
      reviewBody: "Excellent maintenance call. We have an older furnace, and they checked it thoroughly, vacuumed out the dust, and replaced the filter. Will definitely use them for our spring AC check.",
      datePublished: "2026-05-24",
    },
    {
      author: "James P.",
      location: "South Hill, WA",
      reviewRating: 5,
      reviewBody: "Great installation team. They installed a mini-split system in our new home addition. Airflow is fantastic, unit is quiet, and the layout looks clean. Excellent pricing compared to local competitors.",
      datePublished: "2026-05-29",
    },
  ];

  const schemaMarkup = getReviewSchema(reviews);

  return (
    <div className="bg-primary text-white">
      {/* Inject Review Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* Subpage Header */}
      <section className="relative py-16 md:py-24 lg:py-40 border-b border-slate-800 overflow-hidden bg-primary">
        {/* Background Image with 80% Opacity */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/images/hero-reviews.png')" }}
        />
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
            Customer Reviews
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Read real feedback from local Pierce County neighbors who trust us with their heating and cooling comfort.
          </p>
        </div>
      </section>

      {/* Testimonials List */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl relative flex flex-col justify-between hover:border-slate-700 transition-colors group"
            >
              <div className="absolute top-6 right-6 opacity-5 group-hover:opacity-10 text-accent transition-opacity">
                <Quote className="w-12 h-12 transform rotate-180 fill-current" />
              </div>

              <div className="space-y-4">
                <div className="flex space-x-1">
                  {[...Array(rev.reviewRating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 text-secondary fill-current" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "{rev.reviewBody}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-850 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-accent">
                  <Heart className="w-4 h-4 text-secondary fill-current" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-heading leading-tight">{rev.author}</h4>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold mt-0.5 tracking-wider font-heading">
                    {rev.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Write a review Prompt */}
      <section className="bg-slate-900 py-16 text-center border-t border-slate-805">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl font-black font-heading text-white">Have We Serviced Your System Recently?</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            We value your feedback. Leave us a review on Google to help other local families find honest HVAC service.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-bold font-heading text-primary bg-secondary hover:bg-secondary/90 transition-colors"
            >
              Contact Support Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
