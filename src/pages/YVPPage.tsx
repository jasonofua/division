import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Zap, Skull, Sparkles, Shield, Heart, Swords, ExternalLink } from "lucide-react";
import yvpBox from "@/assets/yvp-box.jpg";
import yvpCards from "@/assets/yvp-cards-spread.jpg";
import yvpPromo from "@/assets/yvp-promo.jpg";
import yvpAbout from "@/assets/yvp-about.jpg";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const YVPPage = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[70vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img src={yvpCards} alt="YVP Cards" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </motion.div>
        <div className="container relative z-10 mx-auto px-6 pb-16 pt-32">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary font-medium mb-6 hover:gap-3 transition-all"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-xs font-semibold">
              Card Game
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mt-4 mb-4">
              Your Village People
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl">
              "A fun card game for wicked people" — Ages 7+ · 2-6 Players · 3-15 mins
            </p>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold mb-6">
                About <span className="text-gradient">Your Village People</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-6">
                A wickedly fun card game where you attack, block, and betray your friends to survive. Easy to learn and impossible to play just once. Unleash your wicked side because only one player makes it out alive.
              </motion.p>
              <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-6">
                Step into a world where mystical powers reign, and deception is the ultimate strategy. Outplay, outsmart and outlast your wicked friends! Think you have what it takes?
              </motion.p>
              <motion.div variants={fadeUp} className="flex gap-6 flex-wrap">
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-primary">7+</div>
                  <div className="text-xs text-muted-foreground">Ages</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-primary">2-6</div>
                  <div className="text-xs text-muted-foreground">Players</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-primary">3-15</div>
                  <div className="text-xs text-muted-foreground">Minutes</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={yvpAbout}
                alt="Your Village People box and cards"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Game Mechanics */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-center mb-4"
          >
            Mystical <span className="text-gradient">Powers</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center text-muted-foreground mb-16 max-w-xl mx-auto"
          >
            Each card type has a unique role in the game — master them all to survive
          </motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Skull,
                title: "Village Attack",
                desc: "Your Village People are out to get you! Attack cards let you target other players and make them lose one life. Deploy at the right moment for maximum impact.",
              },
              {
                icon: Shield,
                title: "Block",
                desc: "Defense is key — use Block cards to protect yourself from incoming attacks. Timing your blocks is the difference between survival and elimination.",
              },
              {
                icon: Heart,
                title: "Resurrection Prayer",
                desc: "Come back from the dead! When you've lost all your lives, a Resurrection Prayer card brings you back into the game. Never count anyone out.",
              },
              {
                icon: Zap,
                title: "Consume & Break",
                desc: "Consume to seven cards to unleash powerful combos. Break through enemy defenses with special ability cards that bend the rules.",
              },
              {
                icon: Swords,
                title: "Revenge Attack",
                desc: "Got attacked? Hit back harder! Revenge Attack cards let you retaliate immediately, turning the tables on your opponent.",
              },
              {
                icon: Sparkles,
                title: "Back From The Dead",
                desc: "The ultimate comeback card. When everyone thinks you're done, rise from elimination and rejoin the battle with a vengeance.",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="text-accent" size={24} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How To Play */}
      <section className="py-24 bg-section-dark overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src={yvpBox}
                alt="YVP Game Box"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold mb-6">
                How To <span className="text-secondary">Play</span>
              </motion.h2>
              <div className="space-y-4">
                {[
                  { step: "01", text: "Each player starts with a set number of lives, represented by life tokens (green gems)." },
                  { step: "02", text: "On your turn, draw a card and play — attack another player, block an incoming attack, or use a special ability." },
                  { step: "03", text: "Your 'Village People' attack cards make opponents lose one life. Use them wisely!" },
                  { step: "04", text: "When you lose all lives, you're out — unless you have a Resurrection Prayer to come back from the dead." },
                  { step: "05", text: "The last player standing with lives remaining wins! Games are quick (3-15 minutes) so rematches are inevitable." },
                ].map((item) => (
                  <motion.div
                    key={item.step}
                    variants={fadeUp}
                    className="flex gap-4 items-start"
                  >
                    <span className="text-secondary font-display font-bold text-lg flex-shrink-0 w-8">
                      {item.step}
                    </span>
                    <p className="opacity-80">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Promo Image */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold mb-6">
                A World of <span className="text-gradient">Mystical Characters</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-6">
                Each card features beautifully illustrated characters from African folklore and modern pop culture. From ancient spirits to street-smart heroes, every character brings unique abilities to the game.
              </motion.p>
              <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed">
                The stunning artwork celebrates African storytelling traditions and brings them to life in a way that's never been done before in tabletop gaming.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={yvpPromo}
                alt="YVP promotional art with characters"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-video"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-4xl font-display font-bold text-accent-foreground max-w-3xl mx-auto leading-tight">
              "A game that proves simplicity, style and strategy can go hand in hand"
            </h3>
            <p className="mt-4 text-accent-foreground/70 font-medium">— @_belleoftheboard_</p>
          </motion.div>
        </div>
      </section>

      {/* More Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-center mb-12"
          >
            What Players <span className="text-gradient">Say</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <p className="text-muted-foreground italic mb-3">
                "If you like games where you are pitted against each other with a little bit of backstabbing along the way, then this is a game that you will want to check out!"
              </p>
              <p className="text-primary font-semibold text-sm">— @boardgameduck</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <p className="text-muted-foreground italic mb-3">
                "A Game that proves simplicity, style and strategy can go hand in hand."
              </p>
              <p className="text-primary font-semibold text-sm">— @_belleoftheboard_</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Think You Have What It Takes?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Get YVP and find out who the real wicked one is in your friend group.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href="https://www.yvpga.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all hover:scale-105 inline-flex items-center gap-2"
              >
                Visit Official Site
                <ExternalLink size={16} />
              </a>
              <Link
                to="/one-chance"
                className="border border-border text-foreground px-8 py-4 rounded-full font-semibold hover:bg-muted transition-colors"
              >
                Explore One Chance →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};

export default YVPPage;
