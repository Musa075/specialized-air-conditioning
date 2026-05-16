import { PageHeader } from "@/components/layout/PageHeader";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { History, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <PageHeader 
        title="About Specialized Air Conditioning" 
        subtitle="A family-owned tradition of HVAC excellence in the Central Valley for over 35 years."
        image="/hero-about.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-8">Our Story</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded in 1988, Specialized Air Conditioning began with a simple mission: to provide the Fresno community with honest, high-quality HVAC services that they could rely on year after year.
                </p>
                <p>
                  As a family-owned business, we understand the importance of a comfortable home. We&apos;ve spent over three decades building a team of expert technicians who share our values of integrity, transparency, and technical excellence.
                </p>
                <p>
                  Today, we continue to serve the Central Valley with the same commitment to customer satisfaction that started it all. We don&apos;t just fix units; we build lasting relationships with our neighbors.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                    <History className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary">35+ Years</h3>
                    <p className="text-sm">Of local expertise</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary">Family Owned</h3>
                    <p className="text-sm">Rooted in the community</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-slate-100 rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                {/* Placeholder for family or team photo */}
                <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                  <p className="text-xl font-bold text-slate-400">Trusted Local HVAC Specialists Since 1988</p>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-0" />
            </div>
          </div>
        </div>
      </section>
      
      <TrustIndicators />

      <section className="py-24 bg-slate-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-10 bg-white/5 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold text-secondary mb-4">Integrity</h3>
              <p className="text-slate-400 leading-relaxed">
                We believe in honest diagnostics and upfront pricing. If you don&apos;t need it, we won&apos;t sell it to you.
              </p>
            </div>
            <div className="p-10 bg-white/5 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold text-secondary mb-4">Excellence</h3>
              <p className="text-slate-400 leading-relaxed">
                Our technicians are highly trained and equipped with the latest tools to ensure every job is done right.
              </p>
            </div>
            <div className="p-10 bg-white/5 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-bold text-secondary mb-4">Community</h3>
              <p className="text-slate-400 leading-relaxed">
                Fresno isn&apos;t just where we work&mdash;it&apos;s our home. we support local events and initiatives throughout the valley.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
