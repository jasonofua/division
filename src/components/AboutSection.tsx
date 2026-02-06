import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold mb-6">
              About <span className="text-gradient">Divisions</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed mb-6">
              Divisions Africa is a developer of original African-centric gaming, media, and entertainment experiences.
            </motion.p>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed">
              Our love for African culture, attention to detail, gaming, media, entertainment and unique experiences is why we are perfectly positioned to lead the future of gaming and entertainment in Africa's emerging market.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            whileHover={{ scale: 1.02, rotate: 1 }}
            className="bg-primary/10 rounded-3xl p-12 flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
              className="text-6xl md:text-7xl font-display font-bold text-primary mb-4"
            >
              D
            </motion.div>
            <h3 className="font-display text-2xl font-bold mb-2 text-foreground">
              divisions
            </h3>
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Africa
            </p>
            <p className="mt-6 text-sm text-muted-foreground italic max-w-xs">
              "Building and inspiring Africa's biggest and most original gaming and entertainment ecosystem"
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
