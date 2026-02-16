import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main className="pt-20 md:pt-24">
        <div className="container-page py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-6" />
            <h1 className="font-display text-3xl text-foreground mb-4">Your cart is empty</h1>
            <p className="font-body text-muted-foreground mb-8">Discover pieces that speak to you.</p>
            <Link
              to="/shop"
              className="inline-block bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase py-3 px-10 rounded-sm hover:opacity-90 transition-opacity"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 md:pt-24">
      <section className="container-page py-12 md:py-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-6xl text-foreground mb-12"
        >
          Cart
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2 space-y-0 divide-y divide-border">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-6 py-6"
                >
                  <Link to={`/product/${item.product.id}`} className="w-24 h-32 md:w-32 md:h-40 flex-shrink-0 overflow-hidden rounded-sm bg-muted">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={`/product/${item.product.id}`} className="font-body text-sm text-foreground hover:text-primary transition-colors">
                        {item.product.name}
                      </Link>
                      <p className="font-body text-sm text-muted-foreground mt-1">${item.product.price}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 border border-border rounded-sm px-2 py-1">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="text-muted-foreground hover:text-foreground">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-body text-xs w-6 text-center text-foreground">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="text-muted-foreground hover:text-foreground">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button onClick={() => removeFromCart(item.product.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card p-8 rounded-sm h-fit"
          >
            <h2 className="font-display text-xl text-foreground mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 text-sm font-body">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${totalPrice}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Free</span>
              </div>
            </div>

            <div className="border-t border-border pt-4 mb-8">
              <div className="flex justify-between font-body text-foreground">
                <span className="font-medium">Total</span>
                <span className="font-display text-xl">${totalPrice}</span>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase py-3 rounded-sm hover:opacity-90 transition-opacity"
            >
              Checkout
            </motion.button>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Cart;
