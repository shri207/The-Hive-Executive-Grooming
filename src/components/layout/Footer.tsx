import { Facebook, Instagram, MapPin, Phone, Clock, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#151515] pt-20 pb-10 border-t border-ivory/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-amber flex items-center justify-center text-graphite font-display font-bold text-2xl">
                H
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-widest uppercase leading-none">
                  The Hive
                </span>
                <span className="text-xs text-amber tracking-widest uppercase mt-1">
                  Executive Grooming
                </span>
              </div>
            </div>
            <p className="text-steel text-sm leading-relaxed max-w-xs">
              Precision grooming for modern executives. Delivering premium services with attention to detail and professional expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-lg tracking-widest uppercase text-ivory">Command Center</h4>
            <div className="flex flex-col gap-3">
              {["Dashboard", "Services", "Membership", "Reviews"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-steel hover:text-amber transition-colors text-sm uppercase tracking-wider w-fit"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-lg tracking-widest uppercase text-ivory">Coordinates</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 text-steel text-sm">
                <MapPin className="w-5 h-5 text-amber shrink-0" />
                <span>Assima Mall<br />Kuwait City, Kuwait</span>
              </div>
              <div className="flex items-center gap-3 text-steel text-sm">
                <Phone className="w-5 h-5 text-amber shrink-0" />
                <span>+965 2233 2185</span>
              </div>
              <div className="flex items-center gap-3 text-steel text-sm">
                <Clock className="w-5 h-5 text-amber shrink-0" />
                <span>10 AM – 10 PM</span>
              </div>
            </div>
          </div>

          {/* Connect */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display text-lg tracking-widest uppercase text-ivory">Comms Link</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-ivory/10 flex items-center justify-center text-steel hover:text-graphite hover:bg-amber transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-ivory/10 flex items-center justify-center text-steel hover:text-graphite hover:bg-amber transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-ivory/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-steel/50 text-xs tracking-wider">
            © 2026 THE HIVE EXECUTIVE GROOMING FOR MEN. ALL RIGHTS RESERVED.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-steel hover:text-amber transition-colors text-xs uppercase tracking-widest"
          >
            Return to Top
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
