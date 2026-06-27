import { motion } from 'framer-motion';
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank, SiCodechef } from 'react-icons/si';

export const DSA = () => {
  return (
    <section className="py-24 bg-surface/30 border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text">Data Structures & Algorithms</h2>
            <div className="w-20 h-1 bg-electricBlue rounded-full" />
            <p className="text-secondaryText text-lg leading-relaxed">
              Strong problem-solving foundation built through competitive programming and consistent practice across multiple platforms.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <a href={import.meta.env.VITE_LEETCODE_URL} target="_blank" className="glass p-4 rounded-xl hover:bg-white/10 transition flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <SiLeetcode className="w-5 h-5 text-[#FFA116]" />
                  <span className="font-semibold text-text">LeetCode</span>
                </div>
                <span className="text-electricBlue group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href={import.meta.env.VITE_GFG_URL} target="_blank" className="glass p-4 rounded-xl hover:bg-white/10 transition flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <SiGeeksforgeeks className="w-5 h-5 text-[#2f8D46]" />
                  <span className="font-semibold text-text">GeeksforGeeks</span>
                </div>
                <span className="text-electricBlue group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href={import.meta.env.VITE_HACKERRANK_URL} target="_blank" className="glass p-4 rounded-xl hover:bg-white/10 transition flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <SiHackerrank className="w-5 h-5 text-[#00EA64]" />
                  <span className="font-semibold text-text">HackerRank</span>
                </div>
                <span className="text-electricBlue group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href={import.meta.env.VITE_CODECHEF_URL} target="_blank" className="glass p-4 rounded-xl hover:bg-white/10 transition flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <SiCodechef className="w-5 h-5 text-[#5B4638]" />
                  <span className="font-semibold text-text">CodeChef</span>
                </div>
                <span className="text-electricBlue group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
            
            {/* Mock Contribution Heatmap */}
            <div className="pt-8">
              <p className="text-sm font-semibold text-secondaryText mb-3">Activity Graph</p>
              <div className="flex flex-wrap gap-1 opacity-80">
                {[...Array(140)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-3 h-3 rounded-[2px] ${Math.random() > 0.7 ? 'bg-electricBlue' : Math.random() > 0.4 ? 'bg-electricBlue/50' : 'bg-white/5'}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-cyanGlow/20 rounded-full blur-[100px] -z-10" />
            <img 
              src="/src/assets/dsa_illustration.png" 
              alt="DSA Concept" 
              className="w-full h-auto rounded-2xl border border-white/10 shadow-2xl glass p-2"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
