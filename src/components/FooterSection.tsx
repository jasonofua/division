import { motion } from "framer-motion";
import { Mail, Globe, Instagram, ArrowUpRight } from "lucide-react";
import contactTokens from "@/assets/contact-tokens.jpg";
import divisionsLogo from "@/assets/divisions-logo.png";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const FooterSection = () => {
  return (
    <footer id="contact" className="bg-section-dark py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold mb-6">
              Get In <span className="text-secondary">Touch</span>
            </motion.h2>
            <div className="space-y-4">
              {[
                { icon: Mail, href: "mailto:babafemi@yvpgame.com", label: "babafemi@yvpgame.com" },
                { icon: Instagram, href: "https://instagram.com/onechancegame", label: "@onechancegame" },
                { icon: Globe, href: "https://www.yvpga.com", label: "www.yvpga.com" },
              ].map((link, i) => (
                <motion.a
                  key={link.label}
                  variants={fadeUp}
                  whileHover={{ x: 6 }}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-all group"
                >
                  <link.icon size={20} className="text-secondary" />
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-secondary" />
                </motion.a>
              ))}
              <motion.div variants={fadeUp} className="flex items-center gap-3 opacity-80">
                <Instagram size={20} className="text-secondary" />
                <span>@yvpgame</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
            className="rounded-2xl overflow-hidden"
          >
            <img
              src={contactTokens}
              alt="Divisions game pieces"
              className="w-full h-64 md:h-80 object-cover rounded-2xl"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="border-t border-primary/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2 font-display text-xl font-bold">
            <img src={divisionsLogo} alt="Divisions" className="w-7 h-7" />
            <span className="text-primary-foreground">Divisions</span>
          </div>
          <p className="text-sm opacity-50">
            © {new Date().getFullYear()} Divisions Africa. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;
