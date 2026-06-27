import { motion } from 'framer-motion';
import { Home, Briefcase, Code, User, Mail, GraduationCap } from 'lucide-react';

const dockItems = [
  { icon: Home, label: 'Home', href: '#home' },
  { icon: User, label: 'About', href: '#about' },
  { icon: Briefcase, label: 'Experience', href: '#experience' },
  { icon: Code, label: 'Projects', href: '#projects' },
  { icon: GraduationCap, label: 'Education', href: '#education' },
  { icon: Mail, label: 'Contact', href: '#contact' },
];

export const FloatingDock = () => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 3.5, duration: 0.5, type: 'spring' }}
        className="flex items-center gap-2 rounded-2xl border border-white/10 bg-surface/80 p-2 backdrop-blur-lg shadow-2xl"
      >
        {dockItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="group relative flex h-12 w-12 items-center justify-center rounded-xl hover:bg-white/10 transition-colors"
          >
            <item.icon className="h-5 w-5 text-secondaryText group-hover:text-white transition-colors" />
            
            {/* Tooltip */}
            <div className="absolute -top-10 scale-0 opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100 rounded bg-surface px-2 py-1 text-xs text-white border border-white/10">
              {item.label}
            </div>
          </a>
        ))}
      </motion.div>
    </div>
  );
};
