import { ShoppingBag } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

const navItems = ["VESTES", "PANTS", "CABAS", "PUFFERS"];

const Navbar = () => {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0.3, 0.7]);
  const blur = useTransform(scrollY, [0, 100], [12, 30]);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 border-b border-foreground/5"
      style={{
        backgroundColor: useTransform(bgOpacity, (v) => `hsla(210, 25%, 8%, ${v})`),
        backdropFilter: useTransform(blur, (v) => `blur(${v}px) saturate(1.6)`),
        WebkitBackdropFilter: useTransform(blur, (v) => `blur(${v}px) saturate(1.6)`),
      }}
    >
      <a href="/" className="font-display text-2xl font-bold tracking-wider text-foreground">
        FRZN
      </a>
      
      <div className="hidden md:flex items-center gap-1">
        {navItems.map((item) => (
          <a
            key={item}
            href="#"
            className="font-body text-xs tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors duration-300 px-4 py-2 hover:bg-foreground/5 rounded-sm"
          >
            {item}
          </a>
        ))}
      </div>

      <button className="relative text-foreground hover:text-primary transition-colors">
        <ShoppingBag size={20} strokeWidth={1.5} />
        <span className="absolute -top-1 -right-2 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
          0
        </span>
      </button>
    </motion.nav>
  );
};

export default Navbar;
