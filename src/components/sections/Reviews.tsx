import { Section, SectionHeader } from "@/components/ui/Section";
import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Salem Al-Kandari", text: "Premium grooming services with excellent attention to detail and professional expertise.", rating: 5 },
  { name: "Aravind Godugu", text: "Excellent haircut and very polite barbers. A great experience with my new look.", rating: 5 },
  { name: "Salman Gilani", text: "Amazing service with excellent shampoo and conditioning.", rating: 5 },
  { name: "Tariq Al-Fadli", text: "The executive lounge is top-tier. Best precision fade I've had in Kuwait.", rating: 5 },
  { name: "Omar Yassin", text: "Highly professional environment. The Chairman package is well worth it for the relaxation alone.", rating: 5 },
  { name: "David Chen", text: "Efficient and perfect execution. Exactly what a busy professional needs during a lunch break.", rating: 5 },
];

export function Reviews() {
  return (
    <Section id="reviews">
      <SectionHeader title="Performance Reports" subtitle="Feedback from our executive clientele." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#151515] border border-ivory/5 p-8 relative flex flex-col gap-6 group hover:border-amber/30 transition-colors"
          >
            <Quote className="absolute top-8 right-8 w-12 h-12 text-ivory/5 group-hover:text-amber/10 transition-colors" />
            
            <div className="flex gap-1 text-amber relative z-10">
              {[...Array(review.rating)].map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-amber" />
              ))}
            </div>
            
            <p className="text-steel flex-grow relative z-10 leading-relaxed italic">"{review.text}"</p>
            
            <div className="border-t border-ivory/5 pt-4 relative z-10">
              <div className="font-display font-medium text-ivory tracking-wider uppercase">{review.name}</div>
              <div className="text-titanium text-xs tracking-widest uppercase mt-1">Verified Client</div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
