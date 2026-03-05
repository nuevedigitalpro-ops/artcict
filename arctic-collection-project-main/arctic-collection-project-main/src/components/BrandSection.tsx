import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import mountainBg from "@/assets/mountain-bg.jpg";

const BrandSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const textScale = useTransform(scrollYProgress, [0.2, 0.5], [0.8, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 0.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative h-[70vh] md:h-screen overflow-hidden flex items-center justify-center">
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img src={mountainBg} alt="" className="w-full h-[120%] object-cover" />
        <div className="absolute inset-0 bg-overlay-dark" />
      </motion.div>

      {/* Graffiti brand text */}
      <motion.div className="relative z-10 text-center select-none" style={{ scale: textScale }}>
        <motion.h2
          className="graffiti-text text-[20vw] leading-none text-foreground"
          style={{ opacity: textOpacity }}
        >
          FRZN
        </motion.h2>
      </motion.div>

      {/* Bottom text blocks */}
      <div className="absolute bottom-12 left-6 md:left-12 right-6 md:right-12 flex justify-between items-end z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-xs glass p-4"
        >
          <p className="font-body text-[10px] tracking-[0.2em] text-muted-foreground leading-relaxed">
            FRZN WAS BORN IN THE MOUNTAINS. NOT AS A TREND, BUT AS A RESPONSE.
          </p>
          <p className="font-body text-[9px] tracking-[0.15em] text-muted-foreground/60 mt-2">
            [ PROTOCOL : ALPINE_SPLIT ]
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hidden md:block max-w-xs glass p-4 text-right"
        >
          <p className="font-body text-[10px] tracking-[0.2em] text-muted-foreground leading-relaxed">
            FOR THOSE WHO CLIMB, NOT FOR THE CROWD.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandSection;
