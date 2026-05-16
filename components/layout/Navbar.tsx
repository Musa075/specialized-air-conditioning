"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Services",
    href: "/services",
    submenu: [
      { name: "AC Repair", href: "/services/ac-repair" },
      { name: "AC Installation", href: "/services/ac-installation" },
      { name: "Heating Repair", href: "/services/heating-repair" },
      { name: "Maintenance", href: "/maintenance" },
      { name: "Indoor Air Quality", href: "/services/indoor-air-quality" },
    ],
  },
  { name: "Financing", href: "/financing" },
  { name: "Reviews", href: "/reviews" },
  { name: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "glass shadow-lg py-2"
          : "bg-background py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-xl md:text-2xl font-extrabold text-primary leading-none tracking-tight">
              SPECIALIZED
            </span>
            <span className="text-sm md:text-base font-bold text-secondary tracking-widest uppercase">
              Air Conditioning
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm font-semibold transition-colors hover:text-secondary flex items-center gap-1",
                    pathname === link.href ? "text-secondary" : "text-foreground"
                  )}
                >
                  {link.name}
                  {link.submenu && <ChevronDown className="w-4 h-4" />}
                </Link>
                {link.submenu && (
                  <div className="absolute top-full left-0 mt-2 w-56 glass rounded-xl shadow-xl border border-border opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 p-2">
                    {link.submenu.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2 text-sm font-medium hover:bg-secondary/10 hover:text-secondary rounded-lg transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:5592266102"
              className="flex flex-col items-end group"
            >
              <span className="text-xs font-bold text-muted-foreground uppercase">Call for service</span>
              <span className="text-lg font-extrabold text-primary group-hover:text-secondary transition-colors">
                (559) 226-6102
              </span>
            </a>
            <Button asChild size="lg" className="rounded-full shadow-lg shadow-primary/20">
              <Link href="/contact">Get Free Estimate</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <a href="tel:5592266102" className="text-primary hover:text-secondary transition-colors">
              <Phone className="w-6 h-6 fill-current" />
            </a>
            <Sheet>
              <SheetTrigger render={
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              } />
              <SheetContent side="right" className="w-full sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    <span className="text-xl font-extrabold text-primary block leading-none">
                      SPECIALIZED
                    </span>
                    <span className="text-xs font-bold text-secondary tracking-widest uppercase">
                      Air Conditioning
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <div key={link.name} className="flex flex-col gap-2">
                      <Link
                        href={link.href}
                        className={cn(
                          "text-xl font-bold transition-colors hover:text-secondary",
                          pathname === link.href ? "text-secondary" : "text-foreground"
                        )}
                      >
                        {link.name}
                      </Link>
                      {link.submenu && (
                        <div className="flex flex-col gap-3 pl-4 border-l-2 border-border">
                          {link.submenu.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="text-base font-medium text-muted-foreground hover:text-secondary"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="mt-4 flex flex-col gap-4">
                    <Button asChild size="lg" className="w-full rounded-xl">
                      <Link href="/contact">Get Free Estimate</Link>
                    </Button>
                    <a
                      href="tel:5592266102"
                      className="flex items-center justify-center gap-3 p-4 border-2 border-primary rounded-xl text-primary font-bold text-lg"
                    >
                      <Phone className="w-5 h-5 fill-current" />
                      (559) 226-6102
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
