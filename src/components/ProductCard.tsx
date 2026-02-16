import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="aspect-[3/4] overflow-hidden rounded-sm bg-muted mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="space-y-1">
          <h3 className="font-body text-sm tracking-wide text-foreground group-hover:text-primary transition-colors duration-200">
            {product.name}
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            ${product.price}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
