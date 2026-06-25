import { Section, SectionHeader } from "@/components/ui/Section";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const reasons = [
  "Precision Grooming",
  "Experienced Barbers",
  "Premium Products",
  "Personalized Consultation",
  "Comfortable Lounge",
  "Efficient Service"
];

export function WhyChoose() {
  return (
    <Section id="why-choose" className="bg-[#18181A] border-y border-ivory/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeader title="Operational Advantages" subtitle="Why The Hive is the preferred command center for modern executives." />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-sm bg-graphite border border-amber/50 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-amber" />
                </div>
                <span className="text-ivory font-medium tracking-wide">{reason}</span>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="relative h-[500px] hidden lg:block">
          {/* Decorative Elements simulating a dashboard */}
          <div className="absolute inset-0 border border-ivory/10 bg-[#151515] p-8 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="font-mono text-amber text-xs tracking-widest">SYSTEM OPTIMIZED</div>
              <div className="flex gap-2">
                <span className="w-2 h-2 bg-amber rounded-full animate-ping"></span>
                <span className="w-2 h-2 bg-titanium rounded-full"></span>
                <span className="w-2 h-2 bg-titanium rounded-full"></span>
              </div>
            </div>
            
            <div className="relative h-64 w-full flex items-end gap-2 border-b border-l border-ivory/10 pb-2 pl-2">
               {/* Simulated Bar Chart */}
               {[40, 70, 45, 90, 65, 80, 100].map((height, i) => (
                 <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 1 }}
                    className={`flex-1 bg-gradient-to-t ${i === 6 ? 'from-amber/20 to-amber' : 'from-ivory/5 to-steel/50'}`}
                 />
               ))}
               <div className="absolute bottom-4 right-4 bg-graphite border border-amber/30 p-3 shadow-xl">
                 <div className="text-xs text-titanium tracking-widest uppercase mb-1">Performance</div>
                 <div className="text-2xl font-display text-amber font-bold">100%</div>
               </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 border-t border-ivory/10 pt-4">
              <div>
                 <div className="text-[10px] text-titanium uppercase tracking-widest">Efficiency</div>
                 <div className="text-ivory font-mono">MAX</div>
              </div>
              <div>
                 <div className="text-[10px] text-titanium uppercase tracking-widest">Precision</div>
                 <div className="text-ivory font-mono">0.1MM</div>
              </div>
              <div>
                 <div className="text-[10px] text-titanium uppercase tracking-widest">Status</div>
                 <div className="text-amber font-mono">READY</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
