"use client";

import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const ContactForm = () => {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormState("success");
    }, 1500);
  };

  if (formState === "success") {
    return (
      <section className="py-24 bg-white" id="contact">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto text-center p-12 bg-green-50 rounded-[3rem] border border-green-100 shadow-xl">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-200">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-extrabold text-primary mb-4">Request Received!</h2>
            <p className="text-lg text-slate-600 mb-8">
              Thank you for reaching out. One of our HVAC specialists will call you shortly to discuss your needs.
            </p>
            <Button onClick={() => setFormState("idle")} variant="outline" className="rounded-full px-8">
              Send Another Message
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-white" id="contact">
      <div className="container mx-auto px-4">
        <div className="bg-slate-50 rounded-[3rem] overflow-hidden shadow-xl border border-slate-100">
          <div className="flex flex-col lg:flex-row">
            {/* Info Side */}
            <div className="lg:w-2/5 bg-primary p-10 md:p-16 text-white relative overflow-hidden">
               {/* Decorative background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
              
              <div className="relative z-10">
                <h2 className="text-4xl font-extrabold mb-8">Get a Free <br /><span className="text-secondary">Quote Today</span></h2>
                <p className="text-white/70 mb-12 text-lg leading-relaxed">
                  Ready to experience the Specialized difference? Fill out the form or give us a call to schedule your free estimate.
                </p>

                <div className="flex flex-col gap-8">
                  <a href="tel:5592266102" className="flex items-start gap-4 group">
                    <div className="p-3 bg-white/10 rounded-xl group-hover:bg-secondary/20 transition-colors">
                      <Phone className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Call Us 24/7</p>
                      <p className="text-xl font-bold group-hover:text-secondary transition-colors">(559) 226-6102</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-xl">
                      <MapPin className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Visit Our Office</p>
                      <p className="text-xl font-bold">7198 E Pine Ave, Fresno</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-xl">
                      <Mail className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-1">Email Us</p>
                      <p className="text-xl font-bold">info@specializedhvac.com</p>
                    </div>
                  </div>
                </div>

                <div className="mt-16 p-6 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Emergency HVAC?</p>
                  <p className="text-sm text-white/70">Call us immediately for emergency response across the Central Valley.</p>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:w-3/5 p-10 md:p-16">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-bold text-primary">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      placeholder="John Doe"
                      className="h-14 px-6 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-sm font-bold text-primary">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      placeholder="(559) 000-0000"
                      className="h-14 px-6 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-bold text-primary">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    placeholder="john@example.com"
                    className="h-14 px-6 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="text-sm font-bold text-primary">Service Needed</label>
                  <select 
                    id="service" 
                    className="h-14 px-6 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                  >
                    <option>AC Repair</option>
                    <option>AC Installation</option>
                    <option>Heating Repair</option>
                    <option>Furnace Installation</option>
                    <option>Maintenance Tune-up</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-bold text-primary">How can we help?</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    placeholder="Tell us about your HVAC needs..."
                    className="p-6 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  ></textarea>
                </div>

                <Button 
                  type="submit" 
                  size="xl" 
                  disabled={formState === "submitting"}
                  className="rounded-full h-16 text-lg font-bold shadow-xl shadow-primary/20 mt-4 group"
                >
                  {formState === "submitting" ? "Sending..." : "Send Request Now"}
                  <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
                
                <p className="text-center text-xs text-slate-400 font-medium">
                  By clicking &quot;Send Request Now&quot;, you agree to our terms and to receive a call back from our team.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
