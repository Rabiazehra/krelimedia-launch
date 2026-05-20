import { motion } from "motion/react";
import { Twitter, Linkedin } from "lucide-react";

// 1. Updated the TEAM array to include social links
const TEAM = [
  {
    name: "Atta Ul Mustafa",
    role: "CEO",
    image: "/atta.png",
    linkedin: "Atta Ul Mustafa Linkdin : www.linkedin.com/in/mustafa-alqadri-9b22122b3",
    twitter: "Twitter: https://x.com/krelimedia"
  },
  {
    name: "Rabia Zehra",
    role: "Managing Director",
    image: "/avatar.png",
    linkedin: "https://www.linkedin.com/in/rabiazehra",
    twitter: "Twitter: https://x.com/krelimedia"
  },
  {
    name: "Abdul Moiz",
    role: "Marketing Head",
    image: "/moiz.jpeg",
    linkedin: "https://www.linkedin.com/in/abdul-moiz-sajjad-3a54b43a2/",
    twitter: "Twitter: https://x.com/krelimedia"
  },
  {
    name: "Muntazier Ali Shan",
    role: "Creative Head",
    image: "/Ali.jpeg",
    linkedin: "https://linkedin.com/in/muntazir-ali-shan-519772252",
    twitter: "Twitter: https://x.com/krelimedia"
  }
];

export default function Team() {
  return (
    <section id="team" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
        <div className="max-w-2xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-brand-mustard font-mono text-xs uppercase tracking-[0.4em] mb-4 block"
          >
            The Creatives
          </motion.span>
          <h2 className="text-5xl md:text-8xl font-bebas tracking-tighter text-pure-white leading-[0.85]">
            Visionaries behind <br /> <span className="text-brand-lime">the legacy.</span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TEAM.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-pure-white/5 border border-pure-white/10 mb-6 relative">
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* 2. Responsive social links mapping */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-green/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                <div className="flex gap-4">
                  <a href={member.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-brand-mustard text-brand-green flex items-center justify-center hover:scale-110 transition-transform">
                    <Linkedin size={18} />
                  </a>
                  <a href={member.twitter} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-brand-lime text-brand-green flex items-center justify-center hover:scale-110 transition-transform">
                    <Twitter size={18} />
                  </a>
                </div>
              </div>
            </div>
            
            <div>
               <h3 className="text-2xl font-bebas text-pure-white mb-1">{member.name}</h3>
               <p className="text-brand-mustard font-mono text-[10px] uppercase tracking-widest">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}