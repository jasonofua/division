import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "I went to a games night last night and guess who was the star of the night? Yes, One Chance! The people I played with enjoyed it so much, the host stole my game, so I had to preorder a new one for myself lol.",
    author: "Happy Customer",
  },
  {
    text: "The best board game ever! After having the most exhausting day, chill vibes.",
    author: "@Mayordollar",
  },
  {
    text: "My friends have known each other over 8-10 years, the game connected with all of us as it felt like our real lives played out, brilliant game.",
    author: "Femi (@_mr_pee_)",
  },
  {
    text: "If you like games where you are pitted against each other with a little bit of backstabbing along the way, then this is a game that you will want to check out!",
    author: "@boardgameduck",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            What People <span className="text-gradient">Say</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Hear from our growing community of players
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
              whileHover={{ y: -6 }}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-shadow"
            >
              <motion.div
                initial={{ rotate: -10, scale: 0 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 + i * 0.1 }}
              >
                <Quote className="text-primary mb-4" size={32} />
              </motion.div>
              <p className="text-foreground leading-relaxed mb-4">
                "{t.text}"
              </p>
              <p className="text-primary font-semibold text-sm">— {t.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
