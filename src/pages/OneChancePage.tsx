import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Users, Dices, BookOpen, Star, MapPin, Banknote, ExternalLink } from "lucide-react";
import oneChanceBox from "@/assets/one-chance-box.jpg";
import oneChancePeople from "@/assets/one-chance-people.jpg";
import oneChanceBoard from "@/assets/one-chance-board.jpg";
import oneChanceWelcome from "@/assets/one-chance-welcome.jpg";
import oneChanceGameplay from "@/assets/one-chance-gameplay.jpg";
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

const OneChancePage = () => {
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
          <img src={oneChanceBoard} alt="One Chance Board" className="w-full h-full object-cover" />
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
            <span className="bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full text-xs font-semibold">
              Board Game
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold mt-4 mb-4">
              One Chance
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl">
              "Intense and unbelievably exciting" — The most Lagosian board game ever.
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
                About <span className="text-gradient">One Chance</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-6">
                One Chance is the most Lagosian board game ever, a one-of-a-kind board game experience. It is very fun, intense, exciting, and educational. An opportunity to bond with friends, family, and loved ones while learning how the world and money truly work (should work for you).
              </motion.p>
              <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed">
                Inspired by the bustling streets of Lagos, the game captures the essence of Nigerian culture — the hustle, the humor, the unexpected twists. Every round is a new adventure where strategy meets chance, and no two games are ever the same.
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
                src={oneChanceBox}
                alt="One Chance box"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Welcome to Lagos */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src={oneChanceWelcome}
                alt="Welcome to Lagos"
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
                Welcome to <span className="text-gradient">Lagos!</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-4">
                A 3-Dimensional immersive Lagos experience. Learn why, how, and when to save, invest and plan your finances to grow wealth while surviving life in Lagos.
              </motion.p>
              <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed">
                Practical experiences, practical examples, and practical solutions to real-world problems, while having a ton of fun.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-center mb-16"
          >
            What Makes It <span className="text-gradient">Special</span>
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Dices,
                title: "Intense Gameplay",
                desc: "Every spin of the wheel brings new challenges — salary, bonus, bank, market, traffic, ajo, or the dreaded 'One Chance'. Navigate Lagos and grow your wealth.",
              },
              {
                icon: Users,
                title: "Bonds People Together",
                desc: "Designed for friends, family, and loved ones. The perfect game night centerpiece that connects generations through shared cultural experiences.",
              },
              {
                icon: BookOpen,
                title: "Financial Education",
                desc: "Learn why, how, and when to save, invest and plan your finances. Practical solutions to real-world money problems while having a ton of fun.",
              },
              {
                icon: Star,
                title: "Uniquely African",
                desc: "Infused with authentic Nigerian culture, Lagos slang, and real-life scenarios. Featuring JAMB, market cards, bank cards, and the iconic One Chance cards.",
              },
              {
                icon: MapPin,
                title: "3D Lagos Experience",
                desc: "A 3-dimensional immersive experience with iconic Lagos landmarks, danfo buses, and characters that bring the city to life on your table.",
              },
              {
                icon: Banknote,
                title: "Real Money Lessons",
                desc: "Players earn money passing Salary, invest through Bank and Market encounters, and navigate chance events — mirrors real financial decision-making.",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gameplay Overview */}
      <section className="py-20 bg-section-dark overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src={oneChanceGameplay}
                alt="One Chance gameplay overview"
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
                Gameplay <span className="text-secondary">Overview</span>
              </motion.h2>
              <div className="space-y-4">
                {[
                  { step: "01", text: "The goal is to be the richest player. All players need to pass JAMB to enter, and when all 32 One Chance cards finish the game ends." },
                  { step: "02", text: "Players earn money when they pass Salary or through chance encounters. They invest their money in the Bank or Market while trying to survive." },
                  { step: "03", text: "Survive the crazy One Chance experiences Nigeria throws at them — from traffic jams to unexpected windfalls." },
                  { step: "04", text: "Navigate through Salary, Bonus, Bank, Market, Ajo, Traffic, Tax, Prison, Ride, and the dreaded One Chance spaces." },
                  { step: "05", text: "The player with the most wealth when the deck runs out wins!" },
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

      {/* Game Contents */}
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
                What's In <span className="text-gradient">The Box</span>
              </motion.h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Game Board with Spinner",
                  "32 One Chance Cards",
                  "Market Cards",
                  "Bank Cards",
                  "Character Tokens",
                  "Naira Currency Notes",
                  "Dice",
                  "Rule Book",
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    variants={fadeUp}
                    className="flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={oneChancePeople}
                alt="People playing One Chance"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Opportunity */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
              The <span className="text-gradient">Opportunity</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-left">
                <h3 className="font-display font-bold text-lg mb-3 text-foreground">Africa's Frontier</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  There is a gaping hole in the gaming industry in Africa as no original African stories are being told globally. In a market expected to reach $340 billion by 2027, Africa is the final frontier to pioneer.
                </p>
              </div>
              <div className="text-left">
                <h3 className="font-display font-bold text-lg mb-3 text-foreground">The Monopoly Parallel</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  One Chance provides a more enjoyable and relatable experience to Monopoly, a game — physical and digital — which generates an excess of 400m in revenue each year.
                </p>
              </div>
              <div className="text-left">
                <h3 className="font-display font-bold text-lg mb-3 text-foreground">First Movers</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  The gaming industry with a direct link to the Metaverse is the next BIG thing. Divisions is poised to be the first movers on the continent.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to Play?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Get your hands on the most exciting board game to come out of Africa.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href="https://instagram.com/onechancegame"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all hover:scale-105 inline-flex items-center gap-2"
              >
                Follow on Instagram
                <ExternalLink size={16} />
              </a>
              <Link
                to="/your-village-people"
                className="border border-border text-foreground px-8 py-4 rounded-full font-semibold hover:bg-muted transition-colors"
              >
                Explore YVP →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};

export default OneChancePage;
