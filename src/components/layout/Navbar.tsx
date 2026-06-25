import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const navItems = [
  { name: "Dashboard", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Membership", href: "#membership" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6 pb-2 transition-all duration-300"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div
          className={`w-full max-w-7xl flex items-center justify-between transition-all duration-500 ${
            isScrolled
              ? "bg-graphite/80 backdrop-blur-md border border-ivory/10 rounded-full px-6 py-3 shadow-2xl shadow-black/50"
              : "px-2 py-4"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("#hero")}>
            <div className="w-8 h-8 rounded-sm bg-amber flex items-center justify-center text-graphite font-display font-bold text-xl">
              H
            </div>
            <span className="font-display font-bold text-lg tracking-widest uppercase hidden sm:block">
              The Hive
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollTo(item.href)}
                className="px-4 py-2 text-sm font-medium text-steel hover:text-amber transition-colors uppercase tracking-wider"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Button
              className="hidden md:flex uppercase tracking-widest text-xs font-bold"
              onClick={() => scrollTo("#appointment")}
            >
              Book Session
            </Button>
            <button
              className="lg:hidden text-ivory p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className={`fixed inset-0 z-40 bg-graphite/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => scrollTo(item.href)}
            className="text-2xl font-display uppercase tracking-widest text-ivory hover:text-amber transition-colors"
          >
            {item.name}
          </button>
        ))}
        <Button onClick={() => scrollTo("#appointment")} size="lg" className="mt-8 uppercase tracking-widest">
          Book Session
        </Button>
      </motion.div>
    </>
  );
}
