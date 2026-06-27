import { motion } from 'framer-motion';

export const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">About Me</h2>
          <div className="w-20 h-1 bg-electricBlue mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-secondaryText text-lg leading-relaxed"
          >
            <p>
              I am a <strong className="text-text font-semibold">Software Engineer</strong> currently building scalable full-stack applications at <strong className="text-text font-semibold">Tiny Data Technologies</strong>. I specialize in the MERN stack and have a deep passion for system design and architecture.
            </p>
            <p>
              With an M.Tech in <strong className="text-text font-semibold">Computer Science & AI</strong>, I approach engineering with a problem-solving mindset. I have solved over 500 Data Structures & Algorithms problems, giving me a strong foundation in writing efficient and optimized code.
            </p>
            <p>
              My focus is on creating real-world production systems—from building secure authentication systems using Keycloak to optimizing MongoDB queries and designing responsive frontend architectures.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden glass p-2"
          >
            <img 
              src="/src/assets/about_illustration.png" 
              alt="Engineering Concept" 
              className="w-full h-auto rounded-xl object-cover mix-blend-lighten"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-electricBlue/20 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
