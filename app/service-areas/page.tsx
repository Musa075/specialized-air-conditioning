import { PageHeader } from "@/components/layout/PageHeader";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { FAQ } from "@/components/sections/FAQ";
import { ContactForm } from "@/components/sections/ContactForm";
import { MapPin, Navigation, CheckCircle2 } from "lucide-react";

const mainAreas = [
  { name: "Fresno", zip: "93701, 93702, 93703+" },
  { name: "Clovis", zip: "93611, 93612, 93613" },
  { name: "Sanger", zip: "93657" },
  { name: "Madera", zip: "93637, 93638" },
  { name: "Selma", zip: "93662" },
  { name: "Kingsburg", zip: "93631" }
];

export default function ServiceAreasPage() {
  return (
    <>
      <PageHeader 
        title="Our Service Areas" 
        subtitle="Proudly serving Fresno, Clovis, and the entire Central Valley region."
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-8">Fast HVAC Service Near You</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                At Specialized Air Conditioning, we understand that when your HVAC system fails, you need help fast. That&apos;s why we maintain a fleet of fully-stocked service vehicles ready to respond to calls throughout the Fresno metropolitan area and surrounding cities.
              </p>
              <div className="space-y-4">
                {[
                  "Prompt same-day scheduling",
                  "24/7 emergency response",
                  "Local technicians who know the Valley",
                  "No extra travel fees for standard areas"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-bold text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {mainAreas.map((area, index) => (
                <div key={index} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                  <MapPin className="w-8 h-8 text-secondary mb-4" />
                  <h3 className="text-xl font-bold text-primary">{area.name}</h3>
                  <p className="text-xs text-muted-foreground mt-2 uppercase tracking-widest font-bold">Serving ZIP Codes</p>
                  <p className="text-sm font-medium mt-1">{area.zip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServiceArea />
      <TrustIndicators />
      <ContactForm />
      <FAQ />
    </>
  );
}
