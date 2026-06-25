import { Section, SectionHeader } from "@/components/ui/Section";
import { motion } from "motion/react";

const steps = [
  { id: "01", title: "Check-In", desc: "Arrival at the executive lounge." },
  { id: "02", title: "Consultation", desc: "Discussing exact requirements." },
  { id: "03", title: "Precision Grooming", desc: "Executing the protocol." },
  { id: "04", title: "Finishing Touch", desc: "Refining details." },
  { id: "05", title: "Executive Styling", desc: "Final presentation ready." },
];

export function Journey() {
  return (
    <Section id="journey" className="bg-[#18181A] border-y border-ivory/5">
      <SectionHeader title="Executive Journey" subtitle="The optimized workflow for your grooming experience." />
      
      <div className="relative mt-12">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-ivory/10 -translate-y-1/2 hidden md:block z-0"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.15 }}
              className="flex flex-row md:flex-col items-center md:items-start gap-6 md:gap-4"
            >
              {/* Node */}
              <div className="relative shrink-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-graphite border-2 border-amber flex items-center justify-center text-amber font-mono text-sm font-bold z-10 relative">
                  {step.id}
                </div>
                {/* Glow */}
                <div className="absolute inset-0 bg-amber/20 blur-xl rounded-full"></div>
              </div>
              
              {/* Content */}
              <div className="flex flex-col md:text-left">
                <h4 className="font-display text-lg font-medium text-ivory mb-1">{step.title}</h4>
                <p className="text-steel text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
