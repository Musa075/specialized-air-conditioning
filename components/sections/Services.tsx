import Link from "next/link";
import { 
  Snowflake, 
  Flame, 
  Settings, 
  Wind, 
  Wrench, 
  ThermometerSnowflake,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "AC Repair",
    description: "Expert diagnostics and fast repairs for all makes and models of air conditioners.",
    icon: Wrench,
    href: "/services/ac-repair",
    color: "blue"
  },
  {
    title: "AC Installation",
    description: "High-efficiency cooling systems professionally installed for maximum comfort.",
    icon: Snowflake,
    href: "/services/ac-installation",
    color: "sky"
  },
  {
    title: "Heating Repair",
    description: "Don't get left in the cold. We fix furnaces and heat pumps quickly.",
    icon: Flame,
    href: "/services/heating-repair",
    color: "orange"
  },
  {
    title: "HVAC Maintenance",
    description: "Regular tune-ups to extend the life of your system and lower energy bills.",
    icon: Settings,
    href: "/maintenance",
    color: "indigo"
  },
  {
    title: "Indoor Air Quality",
    description: "Filtration and purification systems to keep your home's air clean and healthy.",
    icon: Wind,
    href: "/services/indoor-air-quality",
    color: "teal"
  },
  {
    title: "Heat Pumps",
    description: "Energy-efficient heating and cooling solutions for year-round comfort.",
    icon: ThermometerSnowflake,
    href: "/services/heat-pumps",
    color: "cyan"
  }
];

export const Services = () => {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">
            Expert HVAC <span className="text-secondary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From emergency repairs to complete system replacements, our experienced technicians handle it all with precision and care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {service.description}
              </p>
              <Button asChild variant="ghost" className="px-4 text-secondary font-bold group-hover:gap-2 transition-all">
                <Link href={service.href} className="flex items-center gap-1">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild size="lg" className="rounded-full px-12 h-14 shadow-xl shadow-primary/20">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
