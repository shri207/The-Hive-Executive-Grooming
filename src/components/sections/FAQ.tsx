import { Section, SectionHeader } from "@/components/ui/Section";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "Do I need an appointment?", a: "While we accept walk-ins based on availability, we highly recommend booking an appointment to ensure zero wait time and dedicated attention." },
  { q: "Do you provide beard styling?", a: "Yes, our beard styling protocols range from precision trims to traditional hot towel experiences, utilizing premium products." },
  { q: "How long does a grooming session take?", a: "An Essential session takes approximately 30 minutes, while Executive and Chairman protocols can take 45-60 minutes for a complete restorative experience." },
  { q: "Do you offer memberships?", a: "Yes, we offer tiered membership plans (Essential, Executive, Chairman) designed for continuous care and priority booking." },
  { q: "Which products are used?", a: "We exclusively utilize premium, industry-leading grooming products curated for optimal hair and skin health." },
  { q: "What are your business hours?", a: "Our command center operates daily from 10 AM to 10 PM to accommodate executive schedules." },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq">
      <div className="max-w-3xl mx-auto">
        <SectionHeader title="Operational Queries" subtitle="Frequently asked questions regarding our protocols and facilities." className="text-center items-center" />
        
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className={`border transition-colors duration-300 ${openIndex === i ? 'border-amber/50 bg-[#18181A]' : 'border-ivory/10 bg-[#151515] hover:border-ivory/30'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-display font-medium text-ivory tracking-wide">{faq.q}</span>
                <span className={`shrink-0 ml-4 w-8 h-8 flex items-center justify-center rounded-sm border ${openIndex === i ? 'border-amber text-amber' : 'border-ivory/20 text-steel'}`}>
                  {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-steel leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
