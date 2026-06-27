import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileDown, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const scriptURL = 'https://script.google.com/macros/s/AKfycbynLzGbEm-_yy30ogly6HNlJE9AOK_ROJkCRfbdeOHp4SvBo6UOhmUCsDNEbeof8-Qw/exec';
    
    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
      .then(response => {
        if (response.ok) {
          setStatus('success');
          form.reset();
          setTimeout(() => setStatus('idle'), 5000);
        } else {
          setStatus('error');
          setTimeout(() => setStatus('idle'), 5000);
        }
      })
      .catch(error => {
        console.error('Error!', error.message);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      });
  };

  return (
    <section id="contact" className="py-24 relative bg-surface/50 border-t border-white/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Let's Connect</h2>
          <div className="w-20 h-1 bg-electricBlue mx-auto rounded-full mb-6" />
          <p className="text-secondaryText">Looking for new opportunities and interesting problems to solve.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-text mb-6">Contact Information</h3>
            
            <a href="mailto:venkyvenkatesh3210@gmail.com" className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-white/10 transition group">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-electricBlue/20 transition">
                <Mail className="w-6 h-6 text-text group-hover:text-electricBlue transition" />
              </div>
              <div>
                <p className="text-sm text-secondaryText">Email</p>
                <p className="text-text font-medium">venkyvenkatesh3210@gmail.com</p>
              </div>
            </a>
            
            <div className="flex items-center gap-4 p-4 glass rounded-xl">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-text" />
              </div>
              <div>
                <p className="text-sm text-secondaryText">Location</p>
                <p className="text-text font-medium">Visakhapatnam, India</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a href={import.meta.env.VITE_LINKEDIN_URL} target="_blank" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#0077b5] transition hover:text-white">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href={import.meta.env.VITE_GITHUB_URL} target="_blank" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/20 transition hover:text-white">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="/resume/Venkatesh_Yelisetti_Resume.pdf" target="_blank" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-electricBlue transition hover:text-white" title="Download Resume">
                <FileDown className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl flex flex-col gap-4 relative"
            onSubmit={handleSubmit}
          >
            <h3 className="text-xl font-bold text-text mb-2">Send a Message</h3>
            
            <div>
              <label className="block text-sm font-medium text-secondaryText mb-1">Name</label>
              <input type="text" name="Name" required className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-electricBlue focus:ring-1 focus:ring-electricBlue transition" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondaryText mb-1">Email</label>
              <input type="email" name="Email" required className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-electricBlue focus:ring-1 focus:ring-electricBlue transition" placeholder="john@example.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondaryText mb-1">Message</label>
              <textarea name="Message" required rows={4} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-text focus:outline-none focus:border-electricBlue focus:ring-1 focus:ring-electricBlue transition resize-none" placeholder="Hello..." />
            </div>
            
            <button 
              type="submit" 
              disabled={status === 'submitting'}
              className="w-full bg-electricBlue hover:bg-electricBlue/80 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition mt-2 flex items-center justify-center gap-2"
            >
              {status === 'submitting' ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : 'Send Message'}
            </button>

            {status === 'success' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-400 text-sm mt-2 justify-center">
                <CheckCircle2 className="w-4 h-4" /> Message sent successfully!
              </motion.div>
            )}
            
            {status === 'error' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-400 text-sm mt-2 justify-center">
                <AlertCircle className="w-4 h-4" /> Something went wrong. Please try again.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-24 border-t border-white/5 text-center py-6">
        <p className="text-secondaryText text-sm">
          © {new Date().getFullYear()} Venkatesh Yelisetti. Built with React.
        </p>
      </div>
    </section>
  );
};
