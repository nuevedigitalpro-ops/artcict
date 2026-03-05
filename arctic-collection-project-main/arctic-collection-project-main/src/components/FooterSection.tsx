import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import mountainBg from "@/assets/mountain-bg.jpg";

const FooterSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const textY = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={mountainBg} alt="" className="w-full h-full object-cover object-bottom" />
        <div className="absolute inset-0 bg-overlay-gradient" />
      </div>

      <motion.div className="relative z-10 px-6 md:px-12 py-24 md:py-40" style={{ y: textY }}>
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display text-5xl md:text-7xl lg:text-[8rem] font-bold leading-[0.9] tracking-tight text-foreground max-w-5xl"
        >
          BUILT FOR COLD<br />
          MADE FOR HEIGHT<br />
          FORGED TO LAST
        </motion.h2>
      </motion.div>

      {/* Footer bar */}
      <div className="relative z-10 border-t border-foreground/5 px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4 glass-strong">
        <span className="font-display text-sm tracking-wider text-foreground">FRZN</span>
        <div className="flex gap-6">
          {["INSTAGRAM", "TWITTER", "DISCORD"].map((social) => (
            <a key={social} href="#" className="font-body text-[10px] tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors">
              {social}
            </a>
          ))}
        </div>
        <span className="font-body text-[10px] tracking-wider text-muted-foreground">
          © 2026 FRZN. ALL RIGHTS RESERVED.
        </span>
      </div>
    </section>
  );
};

export default FooterSection;
