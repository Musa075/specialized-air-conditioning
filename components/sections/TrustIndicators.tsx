import { Users, ShieldCheck, BadgeCheck, Zap } from "lucide-react";

const indicators = [
  {
    icon: Users,
    title: "Family Owned",
    description: "Personal service since 1988",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: Zap,
    title: "Same Day Service",
    description: "Fast response when you need it",
    color: "text-orange-600",
    bg: "bg-orange-50"
  },
  {
    icon: BadgeCheck,
    title: "Licensed & Insured",
    description: "Full protection for your home",
    color: "text-green-600",
    bg: "bg-green-50"
  },
  {
    icon: ShieldCheck,
    title: "Honest Pricing",
    description: "No hidden fees, ever",
    color: "text-purple-600",
    bg: "bg-purple-50"
  }
];

export const TrustIndicators = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {indicators.map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-4 p-6 rounded-2xl border border-border hover:shadow-lg transition-all duration-300 group"
            >
              <div className={`${item.bg} ${item.color} p-4 rounded-xl group-hover:scale-110 transition-transform`}>
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-primary">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
