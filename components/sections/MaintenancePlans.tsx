import { Check, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
  "Two Seasonal Performance Tune-ups",
  "Priority 24-Hour Service",
  "15% Discount on All Repairs",
  "No Overtime Charges",
  "Extends Equipment Life",
  "Lower Monthly Utility Bills"
];

export const MaintenancePlans = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-primary rounded-[3rem] overflow-hidden shadow-2xl relative">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 blur-3xl -z-0" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 blur-3xl -z-0" />

          <div className="flex flex-col lg:flex-row relative z-10">
            {/* Left side: Content */}
            <div className="lg:w-3/5 p-8 md:p-16 text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-secondary rounded-full font-bold text-sm uppercase tracking-wider mb-6">
                <Sparkles className="w-4 h-4 fill-current" />
                <span>Annual Savings Plan</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                Worry-Free <br />
                <span className="text-secondary">Maintenance Membership</span>
              </h2>
              <p className="text-lg text-white/70 mb-10 leading-relaxed">
                Ensure your system runs at peak performance all year long. Our membership plan pays for itself through energy savings and prevented breakdowns.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-secondary/20 p-1 rounded-full">
                      <Check className="w-4 h-4 text-secondary" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Price/CTA */}
            <div className="lg:w-2/5 bg-slate-950 p-8 md:p-16 flex flex-col justify-center items-center text-center">
              <div className="mb-8">
                <p className="text-slate-400 font-bold uppercase tracking-widest text-sm mb-2">Starting at only</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-black text-white">$15</span>
                  <span className="text-slate-400 font-bold">/mo</span>
                </div>
              </div>
              
              <Button asChild size="xl" variant="secondary" className="w-full rounded-full font-extrabold text-lg shadow-xl shadow-secondary/20 h-16 mb-6">
                <Link href="/maintenance">Join The Club</Link>
              </Button>
              
              <p className="text-xs text-slate-500 font-medium">
                * Billed annually or monthly. Cancel anytime. <br /> See terms for full details.
              </p>

              <div className="mt-8 flex items-center gap-2 text-secondary font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                Peace of Mind Guaranteed
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
