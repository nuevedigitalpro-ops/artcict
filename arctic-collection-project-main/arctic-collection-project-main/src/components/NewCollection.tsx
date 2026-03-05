import { motion } from "framer-motion";
import model1 from "@/assets/model-1.jpg";
import model2 from "@/assets/model-2.jpg";
import model3 from "@/assets/model-3.jpg";
import model4 from "@/assets/model-4.jpg";
import model5 from "@/assets/model-5.jpg";

interface Product {
  name: string;
  subtitle: string;
  price: string;
  image: string;
  colors: string[];
  featured?: boolean;
}

const products: Product[] = [
  { name: "AURORA™", subtitle: "INSULATED PUFFER JACKET", price: "$1,199", image: model1, colors: ["WHITE"], featured: true },
  { name: "FROST SILVER", subtitle: "REFLECTIVE PUFFER JACKET", price: "$1,299", image: model3, colors: ["SILVER", "BLACK"] },
  { name: "POLAR NAVY", subtitle: "DEEP WINTER JACKET", price: "$999", image: model2, colors: ["NAVY", "BLUE"] },
  { name: "STEALTH BLACK", subtitle: "ARCTIC PUFFER JACKET", price: "$1,099", image: model4, colors: ["BLACK", "WHITE"] },
  { name: "ICEBLUE", subtitle: "LIGHT PUFFER JACKET", price: "$899", image: model5, colors: ["ICE BLUE"] },
];

const ProductCard = ({ product, index }: { product: Product; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay: index * 0.1 }}
    className={`group cursor-pointer ${product.featured ? "md:col-span-2 md:row-span-2" : ""}`}
  >
    <div className="relative overflow-hidden glass mb-3">
      <img
        src={product.image}
        alt={product.name}
        className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
          product.featured ? "h-[500px] md:h-[650px]" : "h-[350px] md:h-[420px]"
        }`}
      />
      {/* Hover glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {product.featured && (
        <div className="absolute bottom-0 left-0 right-0 p-6 glass-strong">
          <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-3">
            <span className="font-body text-xs tracking-wider text-muted-foreground">ADD TO CART</span>
            <span className="font-display text-lg font-bold text-primary">{product.price}</span>
          </div>
        </div>
      )}
    </div>
    {!product.featured && (
      <div className="px-1">
        <h3 className="font-display text-sm font-bold tracking-wider text-foreground mb-0.5">
          {product.name}
        </h3>
        <p className="font-body text-[10px] tracking-wider text-muted-foreground mb-1.5">
          {product.subtitle}
        </p>
        <div className="flex items-center gap-2 mb-1">
          {product.colors.map((c) => (
            <span key={c} className="font-body text-[10px] tracking-wider text-muted-foreground">• {c}</span>
          ))}
        </div>
        <p className="font-display text-sm font-bold text-foreground">{product.price}</p>
      </div>
    )}
  </motion.div>
);

const NewCollection = () => {
  return (
    <section className="relative bg-background px-6 md:px-12 py-20 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex items-end justify-between mb-12"
      >
        <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          NEW COLLECTION
        </h2>
        <button className="font-body text-xs tracking-[0.2em] text-muted-foreground glass-light px-4 py-2 hover:text-foreground transition-colors">
          FILTERS
        </button>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products.map((product, i) => (
          <ProductCard key={product.name} product={product} index={i} />
        ))}
      </div>
    </section>
  );
};

export default NewCollection;
