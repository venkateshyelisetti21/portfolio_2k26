import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

interface ArchitectureDiagramProps {
  nodes: string[];
}

export const ArchitectureDiagram = ({ nodes }: ArchitectureDiagramProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      {nodes.map((node, index) => (
        <div key={index} className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="flex h-12 min-w-[160px] items-center justify-center rounded-xl border border-electricBlue/30 bg-electricBlue/10 px-6 font-mono text-sm font-medium text-text shadow-[0_0_15px_rgba(59,130,246,0.15)]"
          >
            {node}
          </motion.div>
          {index < nodes.length - 1 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              whileInView={{ opacity: 1, height: 40 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + 0.1 }}
              className="flex h-10 w-px flex-col items-center overflow-hidden bg-gradient-to-b from-electricBlue/50 to-transparent"
            >
              <ArrowDown className="mt-auto h-4 w-4 text-electricBlue/50" />
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
};
