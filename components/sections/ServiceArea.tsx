import Link from "next/link";
import { MapPin, Navigation } from "lucide-react";

const cities = [
  "Fresno", "Clovis", "Sanger", "Madera", "Selma", 
  "Kerman", "Fowler", "Kingsburg", "Reedley", "Parlier"
];

export const ServiceArea = () => {
  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
      {/* Decorative map pattern or dots */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 text-secondary rounded-full font-bold text-sm uppercase tracking-wider mb-6">
              <Navigation className="w-4 h-4 fill-current" />
              <span>Our Service Area</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              Proudly Serving <br />
              <span className="text-secondary">Fresno & Surrounding Areas</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 max-w-xl">
              We provide fast, reliable HVAC services throughout the Central Valley. Whether you&apos;re in the heart of Fresno or the surrounding communities, we&apos;re just a phone call away.
            </p>
            
            <div className="flex items-center gap-4 p-6 bg-slate-900 rounded-2xl border border-slate-800">
              <MapPin className="w-8 h-8 text-secondary" />
              <div>
                <p className="font-bold text-xl">Headquarters</p>
                <p className="text-slate-400">7198 E Pine Ave, Fresno, CA 93737</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {cities.map((city) => (
                <Link 
                  key={city}
                  href={`/service-areas/${city.toLowerCase()}`}
                  className="group p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl hover:border-secondary hover:bg-secondary/10 transition-all duration-300 text-center"
                >
                  <p className="font-bold text-lg group-hover:text-secondary transition-colors">{city}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">California</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
