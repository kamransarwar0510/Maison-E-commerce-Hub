import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Plus, Minus } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="pt-24 container-page py-20 text-center">
        <p className="text-muted-foreground font-body">Product not found.</p>
        <Link to="/shop" className="text-primary font-body mt-4 inline-block">Back to Shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="pt-20 md:pt-24">
      <div className="container-page py-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>
      </div>

      <section className="container-page pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="aspect-[3/4] overflow-hidden rounded-sm bg-muted"
          >
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-3">
              {product.category}
            </p>
            <h1 className="font-display text-3xl md:text-5xl text-foreground mb-4">{product.name}</h1>
            <p className="font-display text-2xl text-primary mb-6">${product.price}</p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">{product.description}</p>

            {/* Details */}
            <div className="mb-8">
              <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-3">Details</p>
              <ul className="space-y-2">
                {product.details.map((detail, i) => (
                  <li key={i} className="font-body text-sm text-foreground">{detail}</li>
                ))}
              </ul>
            </div>

            {/* Quantity + Add */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3 border border-border rounded-sm px-3 py-2">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-muted-foreground hover:text-foreground transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-body text-sm w-8 text-center text-foreground">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAdd}
                className="flex-1 bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase py-3 px-8 rounded-sm hover:opacity-90 transition-opacity"
              >
                {added ? "Added ✓" : "Add to Cart"}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="container-page pb-20 md:pb-32">
          <h2 className="font-display text-2xl md:text-3xl text-foreground mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetail;
