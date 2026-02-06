import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.6, 0.85]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ scale: bgScale }}
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
        />
        <motion.div className="absolute inset-0 bg-hero" style={{ opacity: overlayOpacity }} />
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        style={{ y: contentY, opacity: contentOpacity }}
        className="container relative z-10 mx-auto px-6 py-32 md:py-0"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.p variants={fadeUp} className="text-secondary font-medium text-lg mb-4">
              Africa's Gaming & Entertainment Pioneer
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-900 leading-[0.95] tracking-tight text-primary-foreground mb-6"
            >
              BUILDING
              <br />
              THE FUTURE
              <br />
              <span className="text-secondary">OF PLAY</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-primary-foreground/70 text-lg max-w-md mb-8">
              Original African-centric gaming, media, and entertainment experiences that share our authentic stories.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all hover:scale-105 inline-flex items-center gap-2"
              >
                Explore Our Games
                <ArrowRight size={18} />
              </a>
              <a
                href="#about"
                className="border border-primary-foreground/30 text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary-foreground/10 transition-all hover:scale-105 inline-flex items-center gap-2"
              >
                Learn More
                <ArrowRight size={18} />
              </a>
            </motion.div>
          </div>

          <motion.div variants={scaleIn} className="hidden md:flex flex-col items-end gap-4">
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="border border-primary-foreground/20 rounded-2xl p-8 backdrop-blur-sm bg-primary-foreground/5 max-w-sm"
            >
              {[
                { value: "2", label: "Original Games" },
                { value: "1st", label: "Mover in Africa" },
                { value: "∞", label: "Fun & Culture" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + i * 0.2 }}
                  className="flex items-baseline gap-2 mb-2 last:mb-0"
                >
                  <span className="text-5xl font-display font-bold text-secondary">{item.value}</span>
                  <span className="text-primary-foreground/60 text-sm">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
