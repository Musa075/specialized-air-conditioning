import { PageHeader } from "@/components/layout/PageHeader";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const allReviews = [
  {
    name: "John Thompson",
    location: "Fresno, CA",
    text: "Excellent service! They were professional, efficient, and left our place spotless after installing the new AC unit. The financing was a breeze to set up.",
    rating: 5,
    date: "2 weeks ago"
  },
  {
    name: "Amanda Garcia",
    location: "Clovis, CA",
    text: "Highly recommended Specialized AC! They came out for an emergency repair on a Saturday night and had us cooling again in no time. Honest people.",
    rating: 5,
    date: "1 month ago"
  },
  {
    name: "William Wright",
    location: "Sanger, CA",
    text: "I&apos;ve been on their maintenance plan for 3 years now. It&apos;s totally worth it for the peace of mind and the discounts on repairs. Best HVAC company in the valley.",
    rating: 5,
    date: "2 months ago"
  },
  {
    name: "Jessica Lopez",
    location: "Madera, CA",
    text: "They gave us three different options for our furnace replacement, explaining the pros and cons of each. No pressure at all. Great experience.",
    rating: 5,
    date: "3 months ago"
  },
  {
    name: "Kevin Peterson",
    location: "Selma, CA",
    text: "Friendly crew, fair prices, and they really know their stuff. They fixed a leak that two other companies couldn&apos;t find. Saved me hundreds.",
    rating: 5,
    date: "4 months ago"
  },
  {
    name: "Maria Hernandez",
    location: "Fresno, CA",
    text: "A true family business that cares. They even followed up a week later to make sure everything was working perfectly. You don&apos;t see that often these days.",
    rating: 5,
    date: "5 months ago"
  }
];

export default function ReviewsPage() {
  return (
    <>
      <PageHeader 
        title="Customer Reviews" 
        subtitle="See why Fresno homeowners have trusted Specialized Air Conditioning for over 35 years."
        image="/hero-reviews.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allReviews.map((review, index) => (
              <div
                key={index}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed italic mb-8">
                    &quot;{review.text}&quot;
                  </p>
                </div>
                
                <div className="flex items-center justify-between border-t border-slate-200 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-primary text-sm">{review.name}</p>
                      <p className="text-[10px] text-muted-foreground font-medium flex items-center gap-1 uppercase tracking-wider">
                        {review.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{review.date}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-12 bg-primary rounded-[3rem] text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-3xl rounded-full" />
            <h2 className="text-3xl font-extrabold mb-6 relative z-10">We&apos;d Love To Hear From You</h2>
            <p className="text-white/70 mb-10 max-w-xl mx-auto relative z-10">
              Had a great experience with our team? Please share your feedback and help your neighbors make the right choice for their HVAC needs.
            </p>
            <Button variant="secondary" size="lg" className="rounded-full px-12 relative z-10">Write A Review</Button>
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />
    </>
  );
}
