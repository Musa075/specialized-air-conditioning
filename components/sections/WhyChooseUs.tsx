import { CheckCircle2, Trophy, Clock, HeartHandshake, ShieldCheck, Banknote } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description: "Your home is protected. We are fully licensed, bonded, and insured for your peace of mind."
  },
  {
    icon: Banknote,
    title: "Honest Upfront Pricing",
    description: "No surprises. We provide clear, honest estimates before any work begins."
  },
  {
    icon: Clock,
    title: "Fast Same-Day Service",
    description: "We know HVAC issues are urgent. We prioritize fast response times across the Central Valley."
  },
  {
    icon: HeartHandshake,
    title: "Family Owned Values",
    description: "As a family-owned business, we treat your home like our own with integrity and respect."
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <div className="aspect-[4/5] bg-slate-200 flex items-center justify-center">
                 {/* Placeholder for another technician image or branded graphic */}
                 <div className="text-center p-12">
                   <Trophy className="w-20 h-20 text-secondary mx-auto mb-6" />
                   <h3 className="text-3xl font-extrabold text-primary mb-4">35+ Years of Excellence</h3>
                   <p className="text-muted-foreground">Serving Fresno and surrounding areas with pride since 1988.</p>
                 </div>
              </div>
            </div>
            {/* Background elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl -z-10" />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-8 leading-tight">
              The Specialized <br />
              <span className="text-secondary">Difference</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Choosing the right HVAC contractor shouldn&apos;t be stressful. We&apos;ve built our reputation on trust, quality workmanship, and a commitment to our local community.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-primary mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-primary/5 rounded-2xl border border-primary/10 flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
              <p className="font-bold text-primary italic">
                &quot;Our goal isn&apos;t just to fix your AC&mdash;it&apos;s to earn your trust for life.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
