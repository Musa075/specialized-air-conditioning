"use client";

import { motion } from "framer-motion";
import { Star, Quote, CheckCircle } from "lucide-react";

const reviews = [
  {
    name: "Sarah Johnson",
    location: "Clovis, CA",
    text: "Specialized Air Conditioning saved us during the triple-digit heatwave! They were at our house within 3 hours and fixed our AC for a very reasonable price. Highly recommend!",
    rating: 5
  },
  {
    name: "Michael Miller",
    location: "Fresno, CA",
    text: "I&apos;ve used Specialized for over 10 years. They just installed a new high-efficiency system in my home. The crew was professional, clean, and finished ahead of schedule.",
    rating: 5
  },
  {
    name: "Robert Davis",
    location: "Madera, CA",
    text: "Honest and reliable. They didn&apos;t try to upsell me on anything I didn&apos;t need. They fixed my heater and gave me great advice on maintenance. Truly a family-owned gem.",
    rating: 5
  }
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">
            What Your Neighbors <br />
            <span className="text-secondary">Are Saying</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We&apos;ve earned thousands of 5-star reviews by putting our customers first and delivering quality HVAC solutions every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-[2rem] shadow-sm border border-border relative flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-100 -z-0" />
                <p className="text-slate-600 leading-relaxed italic mb-8 relative z-10">
                  &quot;{review.text}&quot;
                </p>
              </div>
              
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-primary">{review.name}</p>
                  <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    Verified Customer | {review.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-6">
          <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                  G
                </div>
              ))}
            </div>
            <p className="font-bold text-primary">4.9/5 based on 1,200+ Google Reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
};
