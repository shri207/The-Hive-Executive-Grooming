import { Section, SectionHeader } from "@/components/ui/Section";
import { motion } from "motion/react";
import { useState } from "react";
import { Maximize2, X } from "lucide-react";

const images = [
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800", category: "Haircuts" },
  { src: "https://images.unsplash.com/photo-1593702288056-ccfb7cecc3fa?auto=format&fit=crop&q=80&w=800", category: "Beard Styling" },
  { src: "https://images.unsplash.com/photo-1521590832167-7bfc17484d20?auto=format&fit=crop&q=80&w=800", category: "Salon Interior" },
  { src: "https://images.unsplash.com/photo-1621644114447-75f14e7a8843?auto=format&fit=crop&q=80&w=800", category: "Executive Lounge" },
  { src: "https://images.unsplash.com/photo-1622288432450-277d0fce5b95?auto=format&fit=crop&q=80&w=800", category: "Products" },
  { src: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?auto=format&fit=crop&q=80&w=800", category: "Before & After" },
];

export function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <Section id="gallery">
      <SectionHeader title="Visual Intelligence" subtitle="A visual record of our operational environment and precision results." />
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative aspect-square md:aspect-[4/3] overflow-hidden bg-[#151515] cursor-pointer"
            onClick={() => setSelectedImg(img.src)}
          >
            <img src={img.src} alt={img.category} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-graphite/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 className="text-ivory w-8 h-8 drop-shadow-lg" />
            </div>
            <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div className="bg-graphite/80 backdrop-blur text-ivory text-xs px-3 py-1.5 uppercase tracking-widest border border-ivory/20 inline-block">
                {img.category}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] bg-graphite/95 backdrop-blur flex items-center justify-center p-4">
          <button onClick={() => setSelectedImg(null)} className="absolute top-6 right-6 text-ivory hover:text-amber transition-colors p-2 bg-graphite/50 rounded-full border border-ivory/10">
            <X className="w-6 h-6" />
          </button>
          <img src={selectedImg} alt="Enlarged view" className="max-w-full max-h-[90vh] object-contain border border-ivory/20 shadow-2xl" />
        </div>
      )}
    </Section>
  );
}
