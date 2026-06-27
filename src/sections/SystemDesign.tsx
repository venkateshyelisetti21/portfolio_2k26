import { motion } from 'framer-motion';
import { Server, Shield, Activity, RefreshCw, Cpu } from 'lucide-react';

const principles = [
  {
    icon: Server,
    title: "Scalability",
    desc: "Designing decoupled, stateless microservices with proper caching layers and load balancing.",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    icon: Activity,
    title: "Reliability",
    desc: "Implementing graceful degradation, retry mechanisms, and centralized error handling.",
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    icon: Shield,
    title: "Security",
    desc: "Enforcing RBAC, JWT validation, data encryption, and mitigating OWASP vulnerabilities.",
    color: "text-red-400",
    bg: "bg-red-400/10"
  },
  {
    icon: RefreshCw,
    title: "Maintainability",
    desc: "Writing clean, DRY code with solid principles, extensive documentation, and modular architecture.",
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    icon: Cpu,
    title: "Performance",
    desc: "Optimizing database indexing, minimizing network payload, and preventing unnecessary re-renders.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  }
];

export const SystemDesign = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">How I Think As An Engineer</h2>
          <div className="w-20 h-1 bg-electricBlue mx-auto rounded-full mb-6" />
          <p className="text-secondaryText max-w-2xl mx-auto">
            Beyond writing code, I focus on building robust system architectures that can scale and evolve with business needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl hover:bg-white/[0.08] transition-colors border border-white/5"
            >
              <div className={`w-12 h-12 rounded-xl ${principle.bg} flex items-center justify-center mb-4`}>
                <principle.icon className={`w-6 h-6 ${principle.color}`} />
              </div>
              <h3 className="text-xl font-bold text-text mb-3">{principle.title}</h3>
              <p className="text-secondaryText text-sm leading-relaxed">{principle.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
