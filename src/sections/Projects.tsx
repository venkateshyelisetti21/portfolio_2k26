import { motion } from 'framer-motion';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { Code2 } from 'lucide-react';

const projects = [
  {
    title: "Legal Genius",
    description: "Real-Time Legal Case Management Platform with secure workflows, live messaging, and integrated payments.",
    image: "/src/assets/legal_genius.png",
    tech: ["React.js", "Node.js", "MongoDB", "Keycloak", "Razorpay", "WebSockets"],
    features: [
      "Case Management & Workflows",
      "Real-time Messaging via WebSockets",
      "Payment Processing (Razorpay)",
      "WhatsApp & Email Notifications",
    ],
    architecture: ["React", "Node.js API", "MongoDB", "Keycloak", "Razorpay"]
  },
  {
    title: "Axiom Safe",
    description: "Enterprise Airport Cargo Terminal Safety Management System for incident tracking and risk assessments.",
    image: "/src/assets/axiom_safe.png",
    tech: ["React.js", "Node.js", "MongoDB", "Keycloak", "TanStack Query"],
    features: [
      "Incident Tracking & Hazards",
      "Risk Assessments & Audits",
      "Workflow-based Status Approvals",
      "Safety Dashboards",
    ],
    architecture: ["React", "TanStack Query", "Node.js", "MongoDB"]
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-electricBlue mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div key={index} className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image & Architecture Side */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative group ${index % 2 !== 0 ? 'lg:order-2' : ''}`}
              >
                <div className="relative rounded-2xl overflow-hidden glass p-2 shadow-2xl">
                  <img src={project.image} alt={project.title} className="w-full h-auto rounded-xl object-cover" />
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                    <div className="p-6 w-full max-w-sm">
                      <h4 className="text-center text-sm font-bold text-white mb-4 uppercase tracking-wider">Architecture Flow</h4>
                      <ArchitectureDiagram nodes={project.architecture} />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={index % 2 !== 0 ? 'lg:order-1' : ''}
              >
                <h3 className="text-3xl font-bold text-text mb-4">{project.title}</h3>
                <p className="text-lg text-secondaryText mb-6">{project.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-text mb-3 uppercase tracking-wider">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-secondaryText text-sm">
                        <Code2 className="w-4 h-4 mr-2 text-electricBlue" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-electricBlue/10 text-electricBlue text-xs font-mono rounded-full border border-electricBlue/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
