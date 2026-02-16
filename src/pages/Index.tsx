import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const Index = () => {
  const featured = products.slice(0, 4);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={heroImage} alt="Maison editorial" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/20" />
        </motion.div>

        <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 container-page">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h1 className="font-display text-4xl md:text-7xl lg:text-8xl text-primary-foreground mb-4 max-w-2xl leading-[0.95]">
              Objects of
              <br />
              <em>Intention</em>
            </h1>
            <p className="font-body text-primary-foreground/80 text-sm md:text-base max-w-md mb-8">
              Curated pieces for those who value craft, beauty, and mindful living.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 font-body text-sm tracking-widest uppercase text-primary-foreground border-b border-primary-foreground/50 pb-1 hover:border-primary-foreground transition-colors duration-300 group"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container-page py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl text-foreground">Selected Pieces</h2>
          <Link
            to="/shop"
            className="hidden md:inline-flex items-center gap-2 font-body text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors group"
          >
            View All
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Collections */}
      <section className="container-page pb-20 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <Link to="/shop" className="group block relative aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src={collection1}
                alt="Wear collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors duration-500" />
              <div className="absolute bottom-8 left-8">
                <p className="font-body text-xs tracking-widest uppercase text-primary-foreground/70 mb-2">Collection</p>
                <h3 className="font-display text-3xl text-primary-foreground">Wear</h3>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <Link to="/shop" className="group block relative aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src={collection2}
                alt="Home collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors duration-500" />
              <div className="absolute bottom-8 left-8">
                <p className="font-body text-xs tracking-widest uppercase text-primary-foreground/70 mb-2">Collection</p>
                <h3 className="font-display text-3xl text-primary-foreground">Home</h3>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Banner */}
      <section className="bg-card py-20 md:py-32">
        <div className="container-page text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-6">Our Philosophy</p>
            <h2 className="font-display text-2xl md:text-4xl text-foreground leading-relaxed italic">
              "We believe in objects that carry meaning — pieces crafted with patience, chosen with care, and kept for a lifetime."
            </h2>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Index;
