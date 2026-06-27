import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const terminalCommands = [
  { cmd: 'venkatesh --about', out: 'Full Stack Engineer, M.Tech (CSE-AI), Problem Solver.' },
  { cmd: 'venkatesh --skills', out: 'MERN Stack, TypeScript, Node.js, System Design, DSA.' },
  { cmd: 'venkatesh --experience', out: 'Software Engineer @ Tiny Data Technologies.' },
  { cmd: 'venkatesh --metrics', out: '500+ DSA Problems, 2 Production Apps, 10+ APIs.' },
];

export const TerminalUI = () => {
  const [lines, setLines] = useState<{ cmd: string; out: string }[]>([]);
  const [currentCmdIndex, setCurrentCmdIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (currentCmdIndex >= terminalCommands.length) {
      setIsTyping(false);
      return;
    }

    const currentCommand = terminalCommands[currentCmdIndex];

    if (charIndex < currentCommand.cmd.length) {
      const timeout = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, Math.random() * 50 + 30);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setLines((prev) => [...prev, currentCommand]);
        setCurrentCmdIndex((prev) => prev + 1);
        setCharIndex(0);
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [currentCmdIndex, charIndex]);

  return (
    <div className="w-full max-w-lg rounded-xl overflow-hidden border border-white/10 bg-[#0d1117] font-mono text-sm shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#161b22] px-4 py-2">
        <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
        <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
        <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
        <span className="ml-2 text-xs text-secondaryText">bash - venkatesh</span>
      </div>
      <div className="p-4 h-64 overflow-y-auto">
        {lines.map((line, i) => (
          <div key={i} className="mb-4">
            <div className="flex items-center text-green-400">
              <span className="mr-2">➜</span>
              <span className="text-blue-400">~</span>
              <span className="ml-2 text-text">{line.cmd}</span>
            </div>
            <div className="mt-1 text-secondaryText">{line.out}</div>
          </div>
        ))}
        {isTyping && currentCmdIndex < terminalCommands.length && (
          <div className="flex items-center text-green-400">
            <span className="mr-2">➜</span>
            <span className="text-blue-400">~</span>
            <span className="ml-2 text-text">
              {terminalCommands[currentCmdIndex].cmd.substring(0, charIndex)}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="ml-1 inline-block h-4 w-2 bg-text align-middle"
              />
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
