import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const VisionSection = () => {
  return (
    <section id="vision" className="py-24 bg-section-dark overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold mb-6">
              Our <span className="text-secondary">Vision</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-xl leading-relaxed mb-6 opacity-90">
              Our vision is to pioneer the physical and digital world of gaming and entertainment in Africa by creating products with unique and amazing experiences that share our authentic stories.
            </motion.p>
            <motion.p variants={fadeUp} className="opacity-70 leading-relaxed">
              We will leverage our first mover advantage, diverse team, and ability to infuse culture and connect with Africans around the world to set the standard for gaming experiences across Africa and other emerging markets.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { number: "1st", label: "African Gaming Pioneer" },
              { number: "2", label: "Original Games" },
              { number: "🌍", label: "Emerging Markets Focus" },
              { number: "♾️", label: "Culture & Connection" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: "easeOut" }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-primary/20 backdrop-blur-sm rounded-2xl p-6 text-center border border-primary/20 transition-shadow hover:shadow-xl"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.4 + i * 0.1 }}
                  className="text-3xl md:text-4xl font-display font-bold text-secondary mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-sm opacity-70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
