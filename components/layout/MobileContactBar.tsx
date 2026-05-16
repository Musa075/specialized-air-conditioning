import { Phone, Calendar } from "lucide-react";
import Link from "next/link";

export const MobileContactBar = () => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t border-border p-2">
      <div className="grid grid-cols-2 gap-2">
        <a
          href="tel:5592266102"
          className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-xl font-bold transition-transform active:scale-95 shadow-lg shadow-primary/20"
        >
          <Phone className="w-5 h-5 fill-current" />
          <span>Call Now</span>
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-3 rounded-xl font-bold transition-transform active:scale-95 shadow-lg shadow-secondary/20"
        >
          <Calendar className="w-5 h-5" />
          <span>Free Estimate</span>
        </Link>
      </div>
    </div>
  );
};
