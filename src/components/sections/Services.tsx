import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { motion } from "motion/react";
import { Scissors, Sparkles, Droplets } from "lucide-react";

const services = [
  {
    category: "Hair",
    icon: <Scissors className="w-6 h-6" />,
    items: ["Executive Haircut", "Precision Fade", "Classic Styling", "Hair Treatment"],
    price: "8",
    description: "Precision cuts engineered to your exact specifications.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Beard",
    icon: <Sparkles className="w-6 h-6" />,
    items: ["Beard Sculpting", "Precision Trim", "Shaving", "Hot Towel Experience"],
    price: "6",
    description: "Immaculate beard grooming and traditional hot towel shaves.",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "Executive Care",
    icon: <Droplets className="w-6 h-6" />,
    items: ["Shampoo & Conditioning", "Scalp Therapy", "Facial Grooming", "Head Massage"],
    price: "8",
    description: "Revitalizing treatments to maintain peak appearance.",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800"
  }
];

export function Services() {
  return (
    <Section id="services">
      <SectionHeader 
        title="Executive Services" 
        subtitle="Command-level grooming protocols tailored to your requirements."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group relative bg-[#151515] border border-ivory/10 overflow-hidden rounded-sm flex flex-col h-full"
          >
            {/* Image header */}
            <div className="h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-graphite/60 group-hover:bg-graphite/40 transition-colors z-10"></div>
              <img src={service.image} alt={service.category} className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-100 group-hover:scale-105" />
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber/90 text-graphite flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="font-display text-2xl font-bold text-ivory tracking-widest uppercase">{service.category}</h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow gap-6">
              <p className="text-steel text-sm h-10">{service.description}</p>
              
              <ul className="flex flex-col gap-3 flex-grow">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-ivory/80 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber/50"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-ivory/5 flex items-end justify-between mt-auto">
                <div>
                  <div className="text-titanium text-xs tracking-widest uppercase mb-1">Starting At</div>
                  <div className="font-display text-2xl text-amber font-medium">KD {service.price}</div>
                </div>
                <Button size="sm" onClick={() => document.querySelector("#appointment")?.scrollIntoView({behavior: "smooth"})}>Select</Button>
              </div>
            </div>
            
            {/* Hover Frame */}
            <div className="absolute inset-0 border-2 border-amber/0 group-hover:border-amber/50 transition-colors pointer-events-none z-20"></div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
