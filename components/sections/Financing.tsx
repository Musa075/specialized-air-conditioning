import { Banknote, CreditCard, CalendarCheck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const Financing = () => {
  return (
    <section className="py-24 bg-slate-950 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 text-secondary rounded-full font-bold text-sm uppercase tracking-wider mb-6">
              <Banknote className="w-4 h-4" />
              <span>Flexible Financing</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              Comfort Now, <br />
              <span className="text-secondary">Pay Over Time</span>
            </h2>
            <p className="text-lg text-slate-400 mb-10 max-w-xl">
              A new HVAC system is a significant investment. We offer flexible financing options with fast approvals and low monthly payments, so you don&apos;t have to compromise on your family&apos;s comfort.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-slate-900 p-3 rounded-xl">
                  <CreditCard className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-bold">Low Interest</p>
                  <p className="text-sm text-slate-500">Affordable monthly plans</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-slate-900 p-3 rounded-xl">
                  <CalendarCheck className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="font-bold">Fast Approval</p>
                  <p className="text-sm text-slate-500">Apply and get results quickly</p>
                </div>
              </div>
            </div>

            <Button asChild size="lg" variant="secondary" className="rounded-full px-10 h-14 font-bold text-lg">
              <Link href="/financing">Learn About Financing</Link>
            </Button>
          </div>

          <div className="relative">
             <div className="glass p-10 rounded-[3rem] border-white/5 relative z-10">
                <div className="flex flex-col gap-8 text-center">
                   <div className="mx-auto w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center">
                      <ShieldCheck className="w-10 h-10 text-secondary" />
                   </div>
                   <div>
                      <h3 className="text-2xl font-bold mb-4">Quick Prequalify</h3>
                      <p className="text-slate-400">See what you qualify for without affecting your credit score. Simple, secure, and fast.</p>
                   </div>
                   <div className="p-6 bg-slate-900/50 rounded-2xl border border-white/5">
                      <p className="text-sm font-medium mb-4 italic text-slate-300">&quot;The financing options made it possible for us to upgrade to a high-efficiency unit that&apos;s already saving us money on utilities.&quot;</p>
                      <p className="font-bold text-secondary">&mdash; The Martinez Family</p>
                   </div>
                </div>
             </div>
             {/* Decorative gradients */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-secondary/10 rounded-full blur-[100px] -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};
