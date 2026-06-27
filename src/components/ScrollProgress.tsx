import { motion, useScroll } from "framer-motion";

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-electricBlue via-cyanGlow to-violetAccent z-[150] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
};
