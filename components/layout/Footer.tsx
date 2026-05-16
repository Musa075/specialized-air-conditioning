import Link from "next/link";
import { Phone, Mail, MapPin, Globe, MessageSquare, Share2, CheckCircle } from "lucide-react";

const footerLinks = {
  services: [
    { name: "AC Repair", href: "/services/ac-repair" },
    { name: "AC Installation", href: "/services/ac-installation" },
    { name: "Heating Repair", href: "/services/heating-repair" },
    { name: "Maintenance Plans", href: "/maintenance" },
    { name: "Indoor Air Quality", href: "/services/indoor-air-quality" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Reviews", href: "/reviews" },
    { name: "Financing", href: "/financing" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Contact", href: "/contact" },
  ],
  areas: [
    { name: "Fresno, CA", href: "/service-areas/fresno" },
    { name: "Clovis, CA", href: "/service-areas/clovis" },
    { name: "Sanger, CA", href: "/service-areas/sanger" },
    { name: "Madera, CA", href: "/service-areas/madera" },
    { name: "Selma, CA", href: "/service-areas/selma" },
  ]
};

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex flex-col">
              <span className="text-2xl font-extrabold text-white leading-none">
                SPECIALIZED
              </span>
              <span className="text-sm font-bold text-secondary tracking-widest uppercase">
                Air Conditioning
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Family owned and operated HVAC experts serving Fresno and the Central Valley for over 35 years. Quality service you can trust.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="p-2 bg-slate-900 rounded-full hover:text-secondary transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-slate-900 rounded-full hover:text-secondary transition-colors">
                <MessageSquare className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-slate-900 rounded-full hover:text-secondary transition-colors">
                <Share2 className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="flex flex-col gap-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-secondary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-secondary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-bold text-lg">Get In Touch</h3>
            <div className="flex flex-col gap-4">
              <a href="tel:5592266102" className="flex items-start gap-3 group">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <div>
                  <p className="text-white font-bold group-hover:text-secondary transition-colors">(559) 226-6102</p>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Available 24/7</p>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0" />
                <p>7198 E Pine Ave,<br />Fresno, CA 93737</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <p>info@specializedhvac.com</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 pt-4 border-t border-slate-900">
              <CheckCircle className="w-4 h-4 text-green-500" />
              Licensed & Insured
            </div>
          </div>
        </div>

        {/* Areas Grid */}
        <div className="py-8 border-t border-slate-900 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {footerLinks.areas.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm hover:text-secondary transition-colors"
            >
              HVAC in {link.name}
            </Link>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} Specialized Air Conditioning. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
