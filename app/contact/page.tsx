import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQ } from "@/components/sections/FAQ";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <PageHeader 
        title="Contact Us" 
        subtitle="Get in touch for expert HVAC services in Fresno and surrounding areas."
        image="/hero-contact.png"
      />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-2">Call Us</h3>
              <a href="tel:5592266102" className="text-secondary font-bold text-lg hover:underline">(559) 226-6102</a>
              <p className="text-sm text-muted-foreground mt-2">Available 24/7 for emergencies</p>
            </div>
            
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-2">Email Us</h3>
              <p className="text-secondary font-bold text-lg">info@specializedhvac.com</p>
              <p className="text-sm text-muted-foreground mt-2">We reply within 24 hours</p>
            </div>
            
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-2">Our Office</h3>
              <p className="text-secondary font-bold text-lg">7198 E Pine Ave</p>
              <p className="text-sm text-muted-foreground mt-2">Fresno, CA 93737</p>
            </div>
            
            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-2">Business Hours</h3>
              <p className="text-secondary font-bold text-lg">Mon - Sat: 8am - 6pm</p>
              <p className="text-sm text-muted-foreground mt-2">Closed on Sundays</p>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
      
      <div className="bg-slate-100 py-24">
        <div className="container mx-auto px-4">
          <div className="rounded-[3rem] overflow-hidden h-[500px] shadow-2xl border-8 border-white bg-slate-200">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.3290347862367!2d-119.66063539999999!3d36.762673299999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809459960787bd63%3A0x984f8e30c320684e!2sSpecialized%20Air%20Conditioning!5e0!3m2!1sen!2s!4v1778918251368!5m2!1sen!2s" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
          </div>
        </div>
      </div>

      <FAQ />
    </>
  );
}
