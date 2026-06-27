import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileDown, Mail, Code } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { cn } from '../utils/cn';

const commands = [
  { id: 'projects', label: 'Go to Projects', icon: Code, action: () => document.getElementById('projects')?.scrollIntoView() },
  { id: 'resume', label: 'Download Resume', icon: FileDown, action: () => window.open('/resume/Venkatesh_Yelisetti_Resume.pdf', '_blank') },
  { id: 'contact', label: 'Contact Me', icon: Mail, action: () => document.getElementById('contact')?.scrollIntoView() },
  { id: 'github', label: 'Open GitHub', icon: FaGithub, action: () => window.open(import.meta.env.VITE_GITHUB_URL || 'https://github.com/VenkateshYelisetti', '_blank') },
  { id: 'linkedin', label: 'Open LinkedIn', icon: FaLinkedin, action: () => window.open(import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/venkatesh-yelisetti', '_blank') },
];

export const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleNavigation = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % filteredCommands.length);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (i - 1 + filteredCommands.length) % filteredCommands.length);
      }
      if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
        e.preventDefault();
        filteredCommands[selectedIndex].action();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleNavigation);
    return () => window.removeEventListener('keydown', handleNavigation);
  }, [isOpen, filteredCommands, selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[20vh] sm:pt-[25vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl mx-4"
          >
            <div className="flex items-center border-b border-white/10 px-4">
              <Search className="mr-2 h-5 w-5 text-secondaryText" />
              <input
                autoFocus
                className="flex h-14 w-full bg-transparent text-sm text-text outline-none placeholder:text-secondaryText"
                placeholder="Type a command or search..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
              />
              <div className="text-xs text-secondaryText font-mono border border-white/10 rounded px-1.5 py-0.5">ESC</div>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <p className="p-4 text-center text-sm text-secondaryText">No results found.</p>
              ) : (
                filteredCommands.map((command, i) => (
                  <button
                    key={command.id}
                    onClick={() => {
                      command.action();
                      setIsOpen(false);
                    }}
                    onMouseEnter={() => setSelectedIndex(i)}
                    className={cn(
                      "flex w-full items-center rounded-lg px-3 py-3 text-sm text-secondaryText transition-colors",
                      selectedIndex === i ? "bg-white/5 text-text" : "hover:bg-white/5 hover:text-text"
                    )}
                  >
                    <command.icon className="mr-3 h-4 w-4" />
                    {command.label}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
