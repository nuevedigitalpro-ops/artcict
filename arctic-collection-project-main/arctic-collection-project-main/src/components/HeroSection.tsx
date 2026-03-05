import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroModel from "@/assets/hero-model.jpg";
import mountainBg from "@/assets/mountain-bg.jpg";

const sizes = ["S", "M", "L", "XL"];
const colors = [
  { name: "WHITE", value: "hsl(200, 20%, 95%)" },
  { name: "SILVER", value: "hsl(210, 10%, 80%)" },
];

const HeroSection = () => {
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("WHITE");
  const { scrollYProgress } = useScroll();
  const modelY = useTransform(scrollYProgress, [0, 0.3], [0, -80]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, 40]);
  const bgScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <img src={mountainBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-overlay-gradient" />
      </motion.div>

      {/* Model image */}
      <motion.div
        className="absolute right-0 top-0 h-full w-full md:w-[55%] flex items-end justify-end"
        style={{ y: modelY }}
      >
        <img
          src={heroModel}
          alt="FRZN Artic Collection"
          className="h-[85%] w-auto object-cover object-top opacity-90"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full px-6 md:px-12 pb-16 md:pb-24"
        style={{ y: textY }}
      >
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xs tracking-[0.3em] text-muted-foreground mb-4"
          >
            SEASONAL SERIES NO.1 — ÉDITION LIMITÉE
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.85] tracking-tight text-foreground mb-8"
          >
            COLLECTION<br />
            ARTIC 01<span className="text-primary">™</span>
          </motion.h1>

          {/* Glass panel for selectors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass p-6 mb-6"
          >
            {/* Size selector */}
            <div className="mb-4">
              <p className="font-body text-[10px] tracking-[0.2em] text-muted-foreground mb-2">SIZE</p>
              <div className="flex gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-10 h-10 font-body text-xs tracking-wider border transition-all duration-200 ${
                      selectedSize === size
                        ? "border-primary bg-primary/20 text-foreground"
                        : "border-foreground/10 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color selector */}
            <div>
              <p className="font-body text-[10px] tracking-[0.2em] text-muted-foreground mb-2">COLOUR</p>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className="flex items-center gap-2 group"
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 transition-all ${
                        selectedColor === color.name ? "border-primary scale-110" : "border-foreground/20"
                      }`}
                      style={{ backgroundColor: color.value }}
                    />
                    <span className={`font-body text-xs tracking-wider transition-colors ${
                      selectedColor === color.name ? "text-foreground" : "text-muted-foreground"
                    }`}>
                      {color.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Add to cart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center gap-6"
          >
            <button className="group flex items-center gap-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-8 py-4 font-display text-sm tracking-wider hover:bg-primary transition-all duration-300 hover:shadow-[0_0_30px_hsla(200,60%,65%,0.3)]">
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              ADD TO CART
            </button>
            <span className="font-display text-3xl font-bold text-foreground">$899.99</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
