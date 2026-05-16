import { PageHeader } from "@/components/layout/PageHeader";
import { Services } from "@/components/sections/Services";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQ } from "@/components/sections/FAQ";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { MapPin, CheckCircle2, Phone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: cityParam } = await params;
  const city = cityParam.charAt(0).toUpperCase() + cityParam.slice(1);

  return (
    <>
      <PageHeader 
        title={`HVAC Services in ${city}, CA`} 
        subtitle={`The local experts for AC repair, installation, and heating services in ${city} and surrounding communities.`}
        image="/hero-home.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-8">Trusted {city} HVAC Contractor</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Living in {city}, you know how vital a functioning air conditioner is during the summer months. At Specialized Air Conditioning, we&apos;ve been helping your neighbors in {city} stay comfortable for over 35 years.
                </p>
                <p>
                  Whether you&apos;re near the city center or in the outskirts, our technicians are just a quick drive away. We provide {city} homeowners with honest diagnostics, fair pricing, and high-quality workmanship on every project.
                </p>
              </div>
              
              <div className="mt-12 bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
                <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-secondary" />
                  Services for {city} Residents
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    "Emergency AC Repair",
                    "New System Installation",
                    "Furnace Tune-ups",
                    "Indoor Air Quality Testing",
                    "Ductwork Maintenance",
                    "Financing Available"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="sticky top-32">
              <div className="p-10 bg-secondary rounded-[3rem] text-primary shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/20 blur-3xl rounded-full" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6">Need Service in {city}?</h3>
                  <p className="font-medium mb-8 leading-relaxed">
                    We have technicians in your area today. Call now to schedule a same-day visit.
                  </p>
                  
                  <div className="flex flex-col gap-4">
                    <a href="tel:5592266102" className="flex items-center justify-center gap-3 p-5 bg-primary text-white font-black rounded-2xl hover:bg-slate-900 transition-colors">
                      <Phone className="w-5 h-5 fill-current" />
                      (559) 226-6102
                    </a>
                    <Button asChild variant="outline" className="h-14 border-primary/20 bg-white/50 hover:bg-white rounded-2xl font-bold">
                      <Link href="/contact">Book Estimate Online</Link>
                    </Button>
                  </div>
                  
                  <div className="mt-8 flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-primary/60">
                    <Zap className="w-4 h-4 fill-current" />
                    Fast Response Guaranteed
                  </div>
                </div>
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
