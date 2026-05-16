import { PageHeader } from "@/components/layout/PageHeader";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { FAQ } from "@/components/sections/FAQ";
import { Phone, AlertTriangle, Zap, Clock, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function EmergencyPage() {
  return (
    <>
      <PageHeader 
        title="24/7 Emergency HVAC Service" 
        subtitle="When you need help fast, Specialized Air Conditioning is just a phone call away."
        image="/hero-emergency.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="p-8 md:p-16 bg-red-50 rounded-[3rem] border border-red-100 flex flex-col md:flex-row items-center gap-12 mb-24 shadow-xl shadow-red-100/50">
              <div className="md:w-1/3 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center text-white mb-6 animate-pulse shadow-lg shadow-red-200">
                  <Phone className="w-12 h-12" />
                </div>
                <h2 className="text-2xl font-black text-red-600 uppercase tracking-tighter mb-2">Emergency Hotline</h2>
                <a href="tel:5592266102" className="text-4xl font-black text-primary hover:text-secondary transition-colors">(559) 226-6102</a>
              </div>
              
              <div className="md:w-2/3">
                <h3 className="text-3xl font-extrabold text-primary mb-6">HVAC Emergency? Don&apos;t Wait.</h3>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  The California heat can be dangerous. If your system has failed, we prioritize emergency calls to ensure your family&apos;s safety and comfort. Our technicians are on standby 24 hours a day, 7 days a week.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 font-bold text-primary">
                    <Clock className="w-5 h-5 text-red-500" />
                    Same-Day Response
                  </div>
                  <div className="flex items-center gap-3 font-bold text-primary">
                    <Zap className="w-5 h-5 text-red-500" />
                    Rapid Repairs
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">What Counts As An Emergency?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                If you experience any of the following, call us immediately:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Complete System Failure", desc: "No heating or cooling during extreme temperatures.", icon: AlertTriangle },
                { title: "Burning Odors", desc: "Electrical smells or burning plastic scents from vents.", icon: ShieldAlert },
                { title: "Loud Loud Noises", desc: "Grinding, screeching, or banging from your unit.", icon: AlertTriangle },
                { title: "Rapid Short-Cycling", desc: "The unit turns on and off constantly without cooling.", icon: Zap },
                { title: "Water Leaks", desc: "Significant water pooling around your indoor unit.", icon: Clock },
                { title: "Gas Smells", desc: "If you smell gas, leave immediately and call from outside.", icon: ShieldAlert }
              ].map((item, index) => (
                <div key={index} className="p-8 bg-white rounded-3xl border border-border shadow-sm hover:border-red-200 transition-all">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-500 mb-6">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Honest Service, No Hidden Surcharges</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12">
            Even in an emergency, we stick to our core values. You&apos;ll get clear pricing and a professional diagnostic before any work begins.
          </p>
          <Button asChild size="xl" variant="secondary" className="rounded-full px-12 font-bold text-lg">
            <Link href="/contact">Schedule Priority Service</Link>
          </Button>
        </div>
      </section>

      <TrustIndicators />
      <FAQ />
    </>
  );
}
