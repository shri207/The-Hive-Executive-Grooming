import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { motion } from "motion/react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Essential",
    price: "15",
    features: ["Haircut", "Wash", "Styling"],
    highlight: false,
  },
  {
    name: "Executive",
    price: "30",
    features: ["Haircut", "Beard Trim", "Facial Grooming", "Priority Booking"],
    highlight: true,
  },
  {
    name: "Chairman",
    price: "55",
    features: ["Complete Grooming", "Scalp Therapy", "Head Massage", "Luxury Styling", "Exclusive Benefits"],
    highlight: false,
  }
];

export function Membership() {
  return (
    <Section id="membership" className="bg-[#18181A] border-y border-ivory/5">
      <SectionHeader title="Membership Plans" subtitle="Select your tier. Continuous care for the distinguished gentleman." />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className={`relative flex flex-col p-8 border ${plan.highlight ? 'bg-graphite border-amber' : 'bg-[#151515] border-ivory/10'}`}
          >
            {plan.highlight && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber text-graphite px-4 py-1 text-xs font-bold uppercase tracking-widest">
                Recommended
              </div>
            )}
            
            <h3 className="font-display text-2xl font-bold text-ivory tracking-widest uppercase mb-2">{plan.name}</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-amber font-display text-4xl font-bold">KD {plan.price}</span>
              <span className="text-steel text-sm uppercase tracking-wider">/ Session</span>
            </div>
            
            <ul className="flex flex-col gap-4 mb-8 flex-grow">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Check className={`w-5 h-5 shrink-0 ${plan.highlight ? 'text-amber' : 'text-steel'}`} />
                  <span className="text-ivory/90">{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button variant={plan.highlight ? "primary" : "outline"} className="w-full" onClick={() => document.querySelector("#appointment")?.scrollIntoView({behavior: "smooth"})}>
              Select Protocol
            </Button>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
