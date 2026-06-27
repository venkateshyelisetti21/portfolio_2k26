import { motion } from 'framer-motion';
import { TerminalUI } from '../components/TerminalUI';
import { FileDown, ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background glowing blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electricBlue/20 rounded-full blur-[120px] opacity-50 animate-blob pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-mono text-secondaryText mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Available for SDE Roles
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-text mb-6 leading-tight"
          >
            Building scalable digital products with <span className="text-gradient">React, Node.js, MongoDB</span>, and strong problem-solving fundamentals.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-secondaryText mb-8 max-w-2xl leading-relaxed"
          >
            Software Engineer at Tiny Data Technologies • MERN Stack Developer • 500+ DSA Problems Solved • M.Tech CSE-AI
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-text px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-white/90"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/resume/Venkatesh_Yelisetti_Resume.pdf"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-text transition-colors hover:bg-white/10"
            >
              <FileDown className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Visual Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative lg:h-[600px] flex flex-col items-center justify-center"
        >
          {/* Main Hero Image */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl glass transform -rotate-3 z-0 opacity-40 mix-blend-screen">
             <img src="/src/assets/hero_workspace.png" alt="Workspace" className="w-full h-full object-cover filter grayscale" />
          </div>

          <div className="relative z-10 w-full transform rotate-2">
            <TerminalUI />
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};
