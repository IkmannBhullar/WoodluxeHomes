'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MapPin, ArrowUpRight, Instagram, Menu } from 'lucide-react';

// --- CONFIGURATION ---
const BRAND = {
  name: "WoodLuxe Homes",
  owner: "Sukhman Singh Sohi",
  location: "Surrey, BC",
  phone: "604-555-0199",
  email: "build@woodluxe.ca"
};

const PROJECTS = [
  {
    title: "The Morgan Creek Estate",
    location: "South Surrey",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop"
  },
  {
    title: "Panorama Ridge Villa",
    location: "Surrey",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
  },
  {
    title: "Fraser Heights Modern",
    location: "North Surrey",
    img: "https://images.unsplash.com/photo-1600596542815-e499388458e7?q=80&w=2675&auto=format&fit=crop"
  }
];

// --- ANIMATION HELPERS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] as const // <--- TypeScript Fix Applied Here
    } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// --- SECTIONS ---

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-8 py-6 mix-blend-difference text-white">
      <span className="text-lg md:text-xl font-serif tracking-widest font-bold uppercase">{BRAND.name}</span>
      <div className="flex items-center gap-4">
        {/* Mobile Contact Icon */}
        <a href="#contact" className="md:hidden p-2">
            <Menu className="w-6 h-6" />
        </a>
        {/* Desktop Button */}
        <button 
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}
          className="hidden md:flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:opacity-70 transition-opacity"
        >
          Inquire <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="h-screen w-full relative flex items-end pb-12 md:pb-24 px-6 md:px-12 bg-[#F4F4F4] text-neutral-900 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-90"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative z-10 w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8 items-end"
      >
        <div className="text-white">
          <motion.div variants={fadeInUp} className="overflow-hidden mb-4">
             <span className="inline-block text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase border-b border-white/50 pb-1">
               Custom Home Builders
             </span>
          </motion.div>
          {/* Mobile Text Size Adjusted: text-5xl on mobile, 8xl on desktop */}
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-serif leading-[0.9]">
            Defined by <br/> <span className="italic font-light">Precision.</span>
          </motion.h1>
        </div>

        <motion.div variants={fadeInUp} className="md:text-right text-white/90">
          <p className="text-base md:text-xl font-light max-w-md ml-auto leading-relaxed">
            We craft bespoke residences in Surrey & The Fraser Valley. 
            A legacy of quality built by {BRAND.owner}.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    // Adjusted padding for mobile (py-16 instead of py-32)
    <section className="py-16 md:py-32 px-6 md:px-12 bg-white text-neutral-900">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-4">
          <span className="block text-xs font-bold tracking-[0.2em] uppercase text-neutral-400 mb-6 md:mb-8">
            The Philosophy
          </span>
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Not just building homes. <br/> Curating lifestyles.</h2>
        </div>
        <div className="md:col-span-1 hidden md:block"></div>
        <div className="md:col-span-7 space-y-8">
          <p className="text-xl md:text-2xl font-light leading-relaxed text-neutral-600">
            "True luxury lies in the subtraction of the unnecessary."
          </p>
          <div className="h-px w-full bg-neutral-200" />
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 text-sm text-neutral-500 leading-loose">
            <p>
              At {BRAND.name}, we believe a home should be a sanctuary. 
              Our approach merges West Coast modernism with timeless construction techniques.
            </p>
            <p>
              From the initial foundation pour in {BRAND.location} to the final fixture installation, 
              we oversee every detail with an obsessive focus on quality.
            </p>
          </div>
          
          <div className="pt-4 md:pt-8">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center">
                    <span className="font-serif italic font-bold text-lg">S</span>
                </div>
                <div>
                    <p className="text-sm font-bold uppercase tracking-wider">Sukhman Singh Sohi</p>
                    <p className="text-xs text-neutral-400">Founder & Lead Builder</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section className="py-16 md:py-32 bg-[#F4F4F4] px-6 md:px-12">
      <div className="max-w-7xl mx-auto mb-10 md:mb-16 flex justify-between items-end">
        <h2 className="text-3xl md:text-4xl font-serif text-neutral-900">Selected Works</h2>
        <span className="hidden md:block text-xs uppercase tracking-widest text-neutral-400">2023 — 2025</span>
      </div>

      <div className="space-y-12 md:space-y-24 max-w-7xl mx-auto">
        {PROJECTS.map((project, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            key={index} 
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden aspect-[16/9] mb-4 md:mb-6">
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10" />
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
              />
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start border-t border-neutral-300 pt-4 md:pt-6 gap-2">
              <div>
                <h3 className="text-xl md:text-2xl font-serif text-neutral-900 mb-1 group-hover:text-yellow-700 transition-colors">{project.title}</h3>
                <div className="flex items-center gap-2 text-neutral-500 text-sm">
                  <MapPin className="w-3 h-3" />
                  {project.location}
                </div>
              </div>
              <ArrowUpRight className="w-6 h-6 text-neutral-300 group-hover:text-neutral-900 transition-colors self-end md:self-start" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 md:py-32 px-6 md:px-12 bg-white text-neutral-900">
      <div className="max-w-4xl mx-auto text-center">
        <span className="block text-xs font-bold tracking-[0.2em] uppercase text-yellow-600 mb-6">
          Start the Conversation
        </span>
        <h2 className="text-4xl md:text-7xl font-serif mb-8 md:mb-12">
          Ready to build?
        </h2>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-16">
            <a href={`tel:${BRAND.phone}`} className="w-full md:w-auto px-8 py-4 border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white transition-all duration-300 uppercase tracking-widest text-xs font-bold">
                Call {BRAND.phone}
            </a>
            <a href={`mailto:${BRAND.email}`} className="w-full md:w-auto px-8 py-4 bg-neutral-900 text-white border border-neutral-900 hover:bg-white hover:text-neutral-900 transition-all duration-300 uppercase tracking-widest text-xs font-bold">
                Email the Team
            </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-sm text-neutral-500 border-t border-neutral-100 pt-12">
             <div className="flex flex-col gap-2">
                <span className="uppercase tracking-widest text-neutral-900 font-bold text-xs">Office</span>
                <span>{BRAND.location}, BC<br/>Canada</span>
             </div>
             <div className="flex flex-col gap-2">
                <span className="uppercase tracking-widest text-neutral-900 font-bold text-xs">Socials</span>
                <div className="flex justify-center gap-4">
                    <span className="hover:text-neutral-900 cursor-pointer flex items-center gap-2">
                        <Instagram className="w-4 h-4"/> @woodluxehomes
                    </span>
                </div>
             </div>
             <div className="flex flex-col gap-2">
                <span className="uppercase tracking-widest text-neutral-900 font-bold text-xs">Legal</span>
                <span>© {new Date().getFullYear()} WoodLuxe Homes<br/>All Rights Reserved</span>
             </div>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main className="bg-white selection:bg-neutral-900 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Contact />
    </main>
  );
}