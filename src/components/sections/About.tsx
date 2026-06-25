import { Section, SectionHeader } from "@/components/ui/Section";
import { motion } from "motion/react";

const stats = [
  { value: "3000+", label: "Satisfied Clients", detail: "Executive members" },
  { value: "10+", label: "Grooming Experts", detail: "Master barbers" },
  { value: "8+", label: "Years Experience", detail: "Industry leaders" },
  { value: "4.4★", label: "Customer Rating", detail: "Based on feedback" },
];

export function About() {
  return (
    <Section id="about" className="bg-[#18181A] border-y border-ivory/5 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber to-transparent"></div>
        <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber to-transparent"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <SectionHeader 
            title="Executive Profile" 
            subtitle="The Hive Executive Grooming for Men delivers premium grooming services with attention to detail, professional expertise and personalized care for modern professionals."
          />
          <div className="flex flex-col gap-6">
            <p className="text-steel leading-relaxed">
              We understand that your time is valuable. Our command center is designed to provide efficient, high-quality services in an environment tailored for the modern executive. From precision cuts to revitalizing treatments, every aspect of our service is engineered for excellence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-graphite border border-ivory/5 p-6 md:p-8 flex flex-col items-start gap-2 relative group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber to-transparent scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></div>
              <div className="text-3xl md:text-4xl font-display font-bold text-ivory">
                {stat.value}
              </div>
              <div>
                <div className="text-amber text-sm font-mono tracking-widest uppercase mb-1">{stat.label}</div>
                <div className="text-titanium text-xs">{stat.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
