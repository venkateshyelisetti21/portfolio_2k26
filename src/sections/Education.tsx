import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

const education = [
  {
    degree: "M.Tech CSE-AI",
    school: "Current",
    date: "Present",
    type: "education"
  },
  {
    degree: "B.Tech ECE",
    school: "Aditya College of Engineering",
    date: "2020 – 2024",
    type: "education"
  },
  {
    degree: "CBSE Intermediate",
    school: "Jawahar Navodaya Vidyalaya",
    date: "2018 – 2020",
    type: "education"
  },
  {
    degree: "CBSE 10th Standard",
    school: "Jawahar Navodaya Vidyalaya",
    date: "2017 – 2018",
    type: "education"
  }
];

const certifications = [
  "PCAP Python Essentials (Cisco)",
  "Certified DSA Internship (Owlcoder)",
  "Recommendation System Project"
];

export const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <GraduationCap className="w-8 h-8 text-electricBlue" />
              <h2 className="text-3xl font-bold text-text">Education</h2>
            </motion.div>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
              {education.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-5 h-5 rounded-full border-4 border-background bg-electricBlue shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2" />
                  <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] glass p-5 rounded-xl border border-white/5">
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <h3 className="font-bold text-text leading-tight">{item.degree}</h3>
                      <span className="text-xs text-electricBlue font-mono whitespace-nowrap shrink-0 mt-0.5">{item.date}</span>
                    </div>
                    <p className="text-sm text-secondaryText">{item.school}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <Award className="w-8 h-8 text-cyanGlow" />
              <h2 className="text-3xl font-bold text-text">Certifications</h2>
            </motion.div>
            
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-5 rounded-xl border border-white/5 flex items-center gap-4 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-cyanGlow/10 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-cyanGlow" />
                  </div>
                  <h3 className="text-sm font-medium text-text">{cert}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
