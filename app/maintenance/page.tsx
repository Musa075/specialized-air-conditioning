import { PageHeader } from "@/components/layout/PageHeader";
import { MaintenancePlans } from "@/components/sections/MaintenancePlans";
import { FAQ } from "@/components/sections/FAQ";
import { Check, ShieldCheck, Zap, Sparkles, Thermometer, Fan, Settings } from "lucide-react";

const tuneupSteps = [
  { title: "Condenser Cleaning", icon: Fan },
  { title: "Refrigerant Check", icon: Thermometer },
  { title: "Electrical Inspection", icon: Zap },
  { title: "System Calibration", icon: Settings },
  { title: "Safety Testing", icon: ShieldCheck },
  { title: "Filter Replacement", icon: Sparkles }
];

export default function MaintenancePage() {
  return (
    <>
      <PageHeader 
        title="HVAC Maintenance Plans" 
        subtitle="Protect your investment and ensure year-round comfort with our priority maintenance."
        image="/hero-maintenance.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-8">Why Annual Maintenance Matters</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Your HVAC system is a complex piece of machinery that works hard all year long&mdash;especially in the Fresno heat. Without regular tune-ups, your system&apos;s efficiency drops, and the risk of costly breakdowns increases.
                </p>
                <ul className="space-y-4 pt-4">
                  {[
                    "Lower monthly energy bills by up to 20%",
                    "Prevent 80% of common breakdowns",
                    "Extend the life of your equipment",
                    "Maintain your manufacturer&apos;s warranty",
                    "Improve indoor air quality"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-slate-700 font-medium">
                      <div className="bg-secondary/10 p-1 rounded-full">
                        <Check className="w-4 h-4 text-secondary" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {tuneupSteps.map((step, index) => (
                <div key={index} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-4">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-primary">{step.title}</h3>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">Our Membership Plan</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join Fresno&apos;s favorite maintenance club and enjoy priority service and exclusive savings.
            </p>
          </div>
        </div>
      </section>

      <MaintenancePlans />
      <FAQ />
    </>
  );
}
