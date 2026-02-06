import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import oneChanceBox from "@/assets/one-chance-box.jpg";
import oneChancePeople from "@/assets/one-chance-people.jpg";
import yvpBox from "@/assets/yvp-box.jpg";

const products = [
  {
    id: "one-chance",
    name: "One Chance",
    tagline: "The Most Lagosian Board Game Ever",
    description:
      "A one-of-a-kind board game experience. It is very fun, intense, exciting, and educational. An opportunity to bond with friends, family, and loved ones while learning how the world and money truly work.",
    features: [
      "Fun, intense & educational",
      "Uniquely African experience",
      "For friends, family & loved ones",
      "Learn about money & the world",
    ],
    image: oneChanceBox,
    secondaryImage: oneChancePeople,
    color: "bg-secondary",
    link: "/one-chance",
  },
  {
    id: "yvp",
    name: "Your Village People",
    tagline: "A Fun Card Game for Wicked People",
    description:
      "Step into a world where mystical powers reign, and deception is the ultimate strategy. Outplay, outsmart and outlast your wicked friends! Think you have what it takes?",
    features: [
      "Mystical powers & strategy",
      "Quick & exciting rounds",
      "Ages 7+",
      "Perfect for game nights",
    ],
    image: yvpBox,
    secondaryImage: null,
    color: "bg-accent",
    link: "/your-village-people",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ProductsSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="products" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Our <span className="text-gradient">Products</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Original African-centric games that bring people together
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-2 mb-12"
        >
          {products.map((product, idx) => (
            <motion.button
              key={product.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                activeTab === idx
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {product.name}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div
              variants={container}
              initial="hidden"
              animate="visible"
              className="order-2 md:order-1"
            >
              <motion.div variants={fadeUp}>
                <div className={`inline-block ${products[activeTab].color} text-secondary-foreground px-4 py-1.5 rounded-full text-xs font-semibold mb-4`}>
                  {products[activeTab].tagline}
                </div>
              </motion.div>
              <motion.h3 variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold mb-4">
                {products[activeTab].name}
              </motion.h3>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-8 leading-relaxed">
                {products[activeTab].description}
              </motion.p>
              <ul className="space-y-3">
                {products[activeTab].features.map((feature, i) => (
                  <motion.li
                    key={feature}
                    variants={fadeUp}
                    className="flex items-center gap-3"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.08, type: "spring" }}
                      className="w-2 h-2 rounded-full bg-primary flex-shrink-0"
                    />
                    <span className="text-foreground">{feature}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.div variants={fadeUp} className="mt-8">
                <Link
                  to={products[activeTab].link}
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-all hover:scale-105 inline-flex items-center gap-2 text-sm"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            </motion.div>

            <div className="order-1 md:order-2">
              <motion.div
                initial={{ scale: 0.9, opacity: 0, rotate: 2 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                whileHover={{ scale: 1.02 }}
                className="relative"
              >
                <img
                  src={products[activeTab].image}
                  alt={products[activeTab].name}
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                {products[activeTab].secondaryImage && (
                  <motion.img
                    initial={{ opacity: 0, x: 20, y: 20 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    src={products[activeTab].secondaryImage}
                    alt={`${products[activeTab].name} gameplay`}
                    className="absolute -bottom-6 -right-6 w-40 h-40 rounded-xl shadow-xl object-cover border-4 border-background hidden lg:block"
                  />
                )}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProductsSection;
