import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, CheckCircle2, X } from 'lucide-react';

const highlights = [
  "Full Stack Engineer with 1+ Years Industry Experience",
  "Production Experience at Tiny Data Technologies",
  "DSA Problem Solver (500+ Problems)",
  "MERN Specialist (MongoDB, Express, React, Node)",
  "M.Tech (CSE-AI) Graduate"
];

export const RecruiterQuickView = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-40 flex items-center gap-2 rounded-full bg-electricBlue px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-electricBlue/20 transition-transform hover:scale-105"
      >
        <Briefcase className="h-4 w-4" />
        <span className="hidden sm:inline">Why Hire Me?</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <h3 className="text-lg font-semibold text-text">Recruiter Quick View</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-1 text-secondaryText hover:bg-white/10 hover:text-text transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-electricBlue shrink-0" />
                      <span className="text-sm text-secondaryText">{highlight}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-8 flex gap-3">
                  <a
                    href="/resume/Venkatesh_Yelisetti_Resume.pdf"
                    target="_blank"
                    className="flex-1 rounded-xl bg-text px-4 py-2.5 text-center text-sm font-semibold text-background transition-colors hover:bg-white/90"
                  >
                    View Resume
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-center text-sm font-semibold text-text transition-colors hover:bg-white/10"
                  >
                    Contact Me
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
