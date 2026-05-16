import { PageHeader } from "@/components/layout/PageHeader";
import { Services } from "@/components/sections/Services";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQ } from "@/components/sections/FAQ";
import { 
  Snowflake, 
  Flame, 
  Wind, 
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const detailedServices = [
  {
    title: "Air Conditioning",
    icon: Snowflake,
    items: ["AC Repair", "AC Installation", "System Maintenance", "Ductless Mini-Splits"],
    desc: "Keeping Fresno cool is our specialty. We handle everything from minor tune-ups to major industrial-scale installations."
  },
  {
    title: "Heating Systems",
    icon: Flame,
    items: ["Furnace Repair", "Furnace Installation", "Heat Pumps", "Thermostat Upgrades"],
    desc: "When the Valley nights get cold, we&apos;re here to keep you warm. We service all gas and electric heating systems."
  },
  {
    title: "Air Quality",
    icon: Wind,
    items: ["Air Purifiers", "UV Lights", "Whole-Home Filtration", "Duct Cleaning"],
    desc: "Breathe easier with our advanced indoor air quality solutions. We remove allergens, dust, and pollutants from your home."
  }
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader 
        title="Our HVAC Services" 
        subtitle="Complete heating, cooling, and air quality solutions for your Fresno home."
        image="/hero-services.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
            {detailedServices.map((group, index) => (
              <div key={index} className="flex flex-col h-full">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
                  <group.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-extrabold text-primary mb-6">{group.title}</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {group.desc}
                </p>
                <ul className="space-y-4 mb-10 flex-grow">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-slate-700">
                      <div className="w-6 h-6 bg-secondary/20 rounded-full flex items-center justify-center text-secondary">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="rounded-full w-full">
                  <Link href={`/services/${group.title.toLowerCase().replace(" ", "-")}`}>Explore {group.title}</Link>
                </Button>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 rounded-[3rem] p-12 md:p-20 border border-slate-100 flex flex-col items-center text-center">
            <ShieldCheck className="w-20 h-20 text-secondary mb-8" />
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">Expertise You Can Trust</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
              Our technicians are NATE-certified and undergo continuous training to stay at the forefront of HVAC technology. Whether you have a 20-year-old furnace or a brand new smart heat pump, we have the skills to maintain and repair it perfectly.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex items-center gap-2 font-black text-slate-400 uppercase tracking-[0.2em] text-sm">
                NATE Certified
              </div>
              <div className="flex items-center gap-2 font-black text-slate-400 uppercase tracking-[0.2em] text-sm">
                Licensed & Insured
              </div>
              <div className="flex items-center gap-2 font-black text-slate-400 uppercase tracking-[0.2em] text-sm">
                35+ Years Exp.
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <TrustIndicators />
      <ContactForm />
      <FAQ />
    </>
  );
}
