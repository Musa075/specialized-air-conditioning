"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Star, CheckCircle2, ShieldCheck } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/5 to-transparent -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent -z-10" />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary rounded-full font-bold text-sm uppercase tracking-wider">
              <Star className="w-4 h-4 fill-current" />
              <span>Fresno&apos;s Most Trusted HVAC Experts</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] tracking-tight">
              Premium Cooling <br />
              <span className="text-secondary">&</span> <span className="text-accent">Heating Solutions</span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Specialized Air Conditioning provides expert repair, installation, and maintenance for your home. Family-owned with over 35 years of honest, reliable service in Fresno and the Central Valley.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button asChild size="xl" className="w-full sm:w-auto rounded-full text-lg shadow-2xl shadow-primary/30 h-16 px-10">
                <Link href="/contact">Get A Free Estimate</Link>
              </Button>
              <a
                href="tel:5592266102"
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 h-16 rounded-full border-2 border-primary text-primary font-bold text-lg hover:bg-primary hover:text-white transition-all group"
              >
                <Phone className="w-5 h-5 fill-current group-hover:animate-bounce" />
                (559) 226-6102
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
                <div>
                  <p className="font-bold text-sm">35+ Years</p>
                  <p className="text-xs text-muted-foreground">Experience</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <div>
                  <p className="font-bold text-sm">Licensed</p>
                  <p className="text-xs text-muted-foreground">& Insured</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                      G
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-bold text-sm">4.9/5 Rating</p>
                  <p className="text-xs text-muted-foreground">Google Reviews</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image
                src="/hero-home.png"
                alt="Professional HVAC Technician"
                width={800}
                height={1000}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -bottom-10 -left-10 glass p-6 rounded-3xl shadow-xl z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-500 rounded-2xl">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Response Time</p>
                  <p className="text-lg font-extrabold text-primary">Fast Same-Day</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-10 -right-10 bg-secondary p-6 rounded-3xl shadow-xl z-20 hidden md:block">
              <p className="text-white font-black text-4xl italic leading-none">FREE</p>
              <p className="text-white/80 font-bold text-sm uppercase tracking-wider">Estimates</p>
            </div>

            {/* Decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-primary/5 rounded-full -z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border-2 border-primary/5 rounded-full -z-10 animate-pulse" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
