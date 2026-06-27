import { motion } from 'framer-motion';

const experience = [
  {
    role: "Software Engineer (Full Stack)",
    company: "Tiny Data Technologies Pvt. Ltd.",
    location: "Visakhapatnam, India",
    date: "Nov 2024 – Present",
    points: [
      "Develop and maintain scalable backend services using Node.js, Express.js, and MongoDB for real-world applications",
      "Design and build RESTful APIs with proper validation, structured responses, and centralized error handling",
      "Implement secure authentication and authorization using JWT and role-based access control (RBAC)",
      "Improve database performance using indexing and optimized MongoDB queries for faster response times",
      "Enhance frontend-backend communication using TanStack Query for efficient data fetching and caching",
      "Develop responsive user interfaces using React.js with reusable components and clean state management"
    ]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-surface/30 border-y border-white/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-electricBlue mx-auto rounded-full" />
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0 space-y-12">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[5px] top-2 h-2 w-2 rounded-full bg-electricBlue shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              
              <div className="glass p-6 md:p-8 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-electricBlue transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-text">{exp.role}</h3>
                    <p className="text-electricBlue font-medium">{exp.company}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs text-secondaryText font-mono">
                      {exp.date}
                    </span>
                    <p className="text-sm text-secondaryText mt-1">{exp.location}</p>
                  </div>
                </div>
                
                <ul className="space-y-3 mt-6">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start text-secondaryText text-sm leading-relaxed">
                      <span className="mr-3 text-electricBlue font-bold mt-0.5">›</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
