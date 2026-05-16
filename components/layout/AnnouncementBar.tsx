import { Phone, Clock } from "lucide-react";

export const AnnouncementBar = () => {
  return (
    <div className="bg-primary text-primary-foreground py-2 px-4 text-sm font-medium">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-secondary" />
            <span>Emergency HVAC Service Available</span>
          </div>
          <span className="hidden md:inline text-primary-foreground/40">|</span>
          <div className="hidden md:flex items-center gap-1">
            <span>Fast Same-Day Service</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a 
            href="tel:5592266102" 
            className="flex items-center gap-2 hover:text-secondary transition-colors"
          >
            <Phone className="w-4 h-4 fill-secondary text-secondary" />
            <span className="font-bold">(559) 226-6102</span>
          </a>
        </div>
      </div>
    </div>
  );
};
