import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Star, Users, Clock, Scissors } from "lucide-react";
import { ThreeAccent } from "./ThreeAccent";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* 3D Accent */}
      <ThreeAccent />

      <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber/30 bg-amber/5 w-fit">
            <span className="w-2 h-2 rounded-full bg-amber animate-pulse"></span>
            <span className="text-amber text-xs font-mono tracking-widest uppercase">System Online</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-[1.1]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ivory to-steel block">
              Precision
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber to-amber/70 block">
              Grooming
            </span>
            <span className="text-3xl md:text-4xl text-titanium mt-2 block tracking-widest">
              For Modern Executives
            </span>
          </h1>

          <p className="text-steel text-lg max-w-xl leading-relaxed">
            Premium grooming services tailored for professionals who value precision, confidence, and efficiency. Experience the executive standard.
          </p>

          <div className="flex flex-wrap gap-4 mt-4">
            <Button size="lg" className="uppercase tracking-widest font-bold" onClick={() => document.querySelector("#appointment")?.scrollIntoView({behavior: "smooth"})}>
              Book Session
            </Button>
            <Button variant="outline" size="lg" className="uppercase tracking-widest font-bold" onClick={() => document.querySelector("#services")?.scrollIntoView({behavior: "smooth"})}>
              View Services
            </Button>
          </div>
        </motion.div>

        {/* Right Dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[600px] w-full flex items-center justify-center lg:justify-end"
        >
          <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
            {/* Metric Card 1 */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
              className="bg-[#151515] border border-ivory/10 p-6 rounded-lg flex flex-col gap-4 relative overflow-hidden group hover:border-amber/50 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="w-16 h-16 text-amber" />
              </div>
              <div className="flex items-center gap-2 text-amber">
                <Star className="w-5 h-5 fill-amber" />
                <span className="font-mono text-sm">4.4 RATING</span>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-ivory">4.4<span className="text-xl text-titanium">/5.0</span></div>
                <div className="text-steel text-sm mt-1">Based on 9 reviews</div>
              </div>
            </motion.div>

            {/* Metric Card 2 */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
              className="bg-[#151515] border border-ivory/10 p-6 rounded-lg flex flex-col gap-4 relative overflow-hidden group hover:border-amber/50 transition-colors mt-8"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Users className="w-16 h-16 text-amber" />
              </div>
              <div className="flex items-center gap-2 text-amber">
                <Users className="w-5 h-5" />
                <span className="font-mono text-sm">MEMBERS</span>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-ivory">3K+</div>
                <div className="text-steel text-sm mt-1">Executive Clients</div>
              </div>
            </motion.div>

            {/* Metric Card 3 */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}
              className="bg-[#151515] border border-ivory/10 p-6 rounded-lg flex flex-col gap-4 relative overflow-hidden group hover:border-amber/50 transition-colors -mt-8"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Scissors className="w-16 h-16 text-amber" />
              </div>
              <div className="flex items-center gap-2 text-amber">
                <Scissors className="w-5 h-5" />
                <span className="font-mono text-sm">EXPERTS</span>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-ivory">10+</div>
                <div className="text-steel text-sm mt-1">Professional Barbers</div>
              </div>
            </motion.div>

            {/* Metric Card 4 */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }}
              className="bg-[#151515] border border-ivory/10 p-6 rounded-lg flex flex-col gap-4 relative overflow-hidden group hover:border-amber/50 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Clock className="w-16 h-16 text-amber" />
              </div>
              <div className="flex items-center gap-2 text-amber">
                <Clock className="w-5 h-5" />
                <span className="font-mono text-sm">HOURS</span>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-ivory">10<span className="text-xl text-titanium">AM</span> - 10<span className="text-xl text-titanium">PM</span></div>
                <div className="text-steel text-sm mt-1">Daily Operations</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
