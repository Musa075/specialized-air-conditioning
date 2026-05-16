import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQ } from "@/components/sections/FAQ";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { CheckCircle2, ArrowRight, Settings, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <>
      <PageHeader 
        title={title} 
        subtitle={`Professional ${title} solutions for homeowners in Fresno and the surrounding Central Valley areas.`}
        image="/hero-services.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-8">Expert {title}</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  When it comes to {title}, Specialized Air Conditioning is the name Fresno trusts. We bring over 35 years of experience to every job, ensuring your system operates at peak efficiency.
                </p>
                <p>
                  Our certified technicians use advanced diagnostic tools to identify issues quickly and provide lasting solutions. We don&apos;t believe in &quot;quick fixes&quot;&mdash;we believe in doing the job right the first time.
                </p>
              </div>
              
              <div className="mt-12 space-y-4">
                <h3 className="text-xl font-bold text-primary mb-6">Our {title} Process:</h3>
                {[
                  "Detailed System Diagnostic",
                  "Upfront & Transparent Estimate",
                  "Expert Repair or Installation",
                  "Full System Performance Test",
                  "Final Area Cleanup & Customer Walkthrough"
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                      {i + 1}
                    </div>
                    <p className="font-bold text-slate-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="sticky top-32">
              <div className="p-10 bg-primary rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/20 blur-3xl rounded-full" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6 text-secondary">Need {title} Fast?</h3>
                  <p className="text-white/70 mb-10 max-w-xl mx-auto">
                Don&apos;t wait for your system to fail completely. Get a professional assessment and enjoy Fresno&apos;s most reliable HVAC service.
              </p>
                  <ul className="space-y-4 mb-10">
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      <span className="font-bold">Fast Same-Day Service</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      <span className="font-bold">Honest Upfront Pricing</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      <span className="font-bold">Licensed & Insured Team</span>
                    </li>
                  </ul>
                  <div className="flex flex-col gap-4">
                    <a href="tel:5592266102" className="flex items-center justify-center gap-3 p-5 bg-secondary text-primary font-black rounded-2xl hover:bg-white transition-colors">
                      <Zap className="w-5 h-5 fill-current" />
                      CALL (559) 226-6102
                    </a>
                    <Button asChild variant="outline" className="h-14 border-white/20 text-white hover:bg-white/10 rounded-2xl font-bold">
                      <Link href="/contact">Request Estimate Online</Link>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center gap-6">
                 <ShieldCheck className="w-12 h-12 text-secondary shrink-0" />
                 <div>
                    <h4 className="font-bold text-primary">Satisfaction Guaranteed</h4>
                    <p className="text-sm text-muted-foreground">We stand behind every {title} with our 100% satisfaction guarantee.</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustIndicators />
      <ContactForm />
      <FAQ />
    </>
  );
}
