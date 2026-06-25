import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { Send } from "lucide-react";

export function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Executive Haircut",
    date: "",
    time: "",
    messageText: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, phone, email, service, date, time, messageText } = formData;
    
    const message = `Hello, I would like to book an executive grooming session.

Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}
Date: ${date}
Time: ${time}
Special Requests: ${messageText || 'None'}

Please confirm my appointment.`;

    window.open(`https://wa.me/96522332185?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <Section id="appointment" className="bg-[#18181A] border-t border-ivory/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <SectionHeader title="Booking Console" subtitle="Schedule your precision grooming session. Our team will confirm via WhatsApp immediately." />
          
          <div className="bg-[#151515] border border-ivory/10 p-8 flex flex-col gap-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-amber/5 rounded-bl-full pointer-events-none"></div>
             
             <div className="flex items-start gap-4">
               <div className="w-12 h-12 rounded-sm bg-graphite border border-ivory/20 flex items-center justify-center font-mono text-amber font-bold shrink-0">
                 01
               </div>
               <div>
                 <h4 className="font-display text-lg text-ivory tracking-widest uppercase">Submit Request</h4>
                 <p className="text-steel text-sm mt-1">Fill out the console parameters with your exact requirements.</p>
               </div>
             </div>
             
             <div className="w-px h-8 bg-ivory/10 ml-6"></div>
             
             <div className="flex items-start gap-4">
               <div className="w-12 h-12 rounded-sm bg-graphite border border-ivory/20 flex items-center justify-center font-mono text-amber font-bold shrink-0">
                 02
               </div>
               <div>
                 <h4 className="font-display text-lg text-ivory tracking-widest uppercase">System Processing</h4>
                 <p className="text-steel text-sm mt-1">Your data is compiled and forwarded to our command center via secure channel.</p>
               </div>
             </div>
             
             <div className="w-px h-8 bg-ivory/10 ml-6"></div>
             
             <div className="flex items-start gap-4">
               <div className="w-12 h-12 rounded-sm bg-graphite border border-amber/50 flex items-center justify-center font-mono text-amber font-bold shrink-0">
                 03
               </div>
               <div>
                 <h4 className="font-display text-lg text-amber tracking-widest uppercase">Confirmation</h4>
                 <p className="text-steel text-sm mt-1">Immediate verification and scheduling alignment via WhatsApp.</p>
               </div>
             </div>
          </div>
        </div>
        
        <div className="bg-[#151515] border border-ivory/10 p-6 md:p-10 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber to-transparent"></div>
          
          <div className="flex justify-between items-center mb-8 border-b border-ivory/10 pb-4">
            <h3 className="font-display text-xl tracking-widest uppercase text-ivory">Input Parameters</h3>
            <span className="font-mono text-xs text-amber animate-pulse">SECURE LINK</span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-titanium uppercase tracking-widest">Full Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="bg-graphite border border-ivory/20 text-ivory px-4 py-3 focus:outline-none focus:border-amber transition-colors" placeholder="John Doe" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-titanium uppercase tracking-widest">Phone Number</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="bg-graphite border border-ivory/20 text-ivory px-4 py-3 focus:outline-none focus:border-amber transition-colors" placeholder="+965 XXXXXXXX" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-titanium uppercase tracking-widest">Email Address</label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} className="bg-graphite border border-ivory/20 text-ivory px-4 py-3 focus:outline-none focus:border-amber transition-colors" placeholder="john@company.com" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-titanium uppercase tracking-widest">Preferred Protocol (Service)</label>
              <select name="service" value={formData.service} onChange={handleChange} className="bg-graphite border border-ivory/20 text-ivory px-4 py-3 focus:outline-none focus:border-amber transition-colors appearance-none cursor-pointer">
                <option>Executive Haircut</option>
                <option>Precision Fade</option>
                <option>Beard Sculpting</option>
                <option>Essential Membership Session</option>
                <option>Executive Membership Session</option>
                <option>Chairman Complete Grooming</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-titanium uppercase tracking-widest">Preferred Date</label>
                <input required type="date" name="date" value={formData.date} onChange={handleChange} className="bg-graphite border border-ivory/20 text-steel px-4 py-3 focus:outline-none focus:border-amber transition-colors color-scheme-dark" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-titanium uppercase tracking-widest">Preferred Time</label>
                <input required type="time" name="time" value={formData.time} onChange={handleChange} className="bg-graphite border border-ivory/20 text-steel px-4 py-3 focus:outline-none focus:border-amber transition-colors color-scheme-dark" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-titanium uppercase tracking-widest">Special Directives (Optional)</label>
              <textarea name="messageText" value={formData.messageText} onChange={handleChange} rows={3} className="bg-graphite border border-ivory/20 text-ivory px-4 py-3 focus:outline-none focus:border-amber transition-colors resize-none" placeholder="Any specific requirements..."></textarea>
            </div>

            <Button type="submit" size="lg" className="w-full mt-4 flex gap-2 uppercase tracking-widest font-bold">
              <Send className="w-4 h-4" />
              Transmit Request
            </Button>
          </form>
        </div>
      </div>
    </Section>
  );
}
