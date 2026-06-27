import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming",
    skills: ["C++", "JavaScript", "TypeScript", "Python"]
  },
  {
    title: "Backend & Systems",
    skills: ["Node.js", "Express.js", "REST APIs", "WebSockets", "JWT", "RBAC", "Keycloak"]
  },
  {
    title: "Frontend",
    skills: ["React.js", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Material UI"]
  },
  {
    title: "Databases",
    skills: ["MongoDB", "SQL", "Redis"]
  },
  {
    title: "Tools & Core CS",
    skills: ["Git", "GitHub", "Postman", "DSA", "System Design", "OOP", "DBMS"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-surface/30 border-y border-white/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Technical Arsenal</h2>
          <div className="w-20 h-1 bg-electricBlue mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl"
            >
              <h3 className="text-lg font-bold text-text mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-secondaryText hover:text-white hover:bg-white/10 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
