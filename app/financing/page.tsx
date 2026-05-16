import { PageHeader } from "@/components/layout/PageHeader";
import { Financing } from "@/components/sections/Financing";
import { FAQ } from "@/components/sections/FAQ";
import { CheckCircle2, CreditCard, Banknote, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const financePlans = [
  {
    title: "No Interest Plan",
    duration: "12 Months",
    description: "Pay for your new system over a year with zero interest if paid in full.",
    icon: Zap
  },
  {
    title: "Low Monthly Payment",
    duration: "60-120 Months",
    description: "Spread your investment over a longer period with competitive low interest rates.",
    icon: Banknote
  },
  {
    title: "Special Promotions",
    duration: "Limited Time",
    description: "Seasonal offers and manufacturer rebates combined with financing.",
    icon: CreditCard
  }
];

export default function FinancingPage() {
  return (
    <>
      <PageHeader 
        title="Flexible Financing Options" 
        subtitle="Get the comfort you need now with our affordable, fast-approval financing plans."
        image="/hero-financing.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {financePlans.map((plan, index) => (
              <div key={index} className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white mb-8">
                  <plan.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-primary mb-2">{plan.title}</h3>
                <p className="text-secondary font-bold mb-6">{plan.duration}</p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {plan.description}
                </p>
                <Button className="rounded-full w-full">Apply Now</Button>
              </div>
            ))}
          </div>

          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 blur-[100px] rounded-full" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-extrabold mb-8">Why Finance With Us?</h2>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                    <div>
                      <p className="font-bold text-xl">Quick Prequalification</p>
                      <p className="text-white/60">Most approvals take less than 5 minutes.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                    <div>
                      <p className="font-bold text-xl">No Hidden Fees</p>
                      <p className="text-white/60">Transparent terms with no prepayment penalties.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                    <div>
                      <p className="font-bold text-xl">Flexible Options</p>
                      <p className="text-white/60">Customized plans for installations and major repairs.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="glass p-10 rounded-3xl text-center">
                <ShieldCheck className="w-16 h-16 text-secondary mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-4">Safe & Secure</h3>
                <p className="text-white/70 mb-8">We partner with leading financial institutions to provide secure and reliable payment solutions.</p>
                <Button variant="secondary" size="lg" className="rounded-full px-10">Start Your Application</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Financing />
      <FAQ />
    </>
  );
}
