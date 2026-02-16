import { motion } from "framer-motion";
import { useState } from "react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-20 md:pt-24">
      <section className="container-page py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl md:text-6xl text-foreground mb-6">
              Get in <em>Touch</em>
            </h1>
            <p className="font-body text-muted-foreground leading-relaxed mb-12 max-w-md">
              Whether you have a question about a product, a custom order inquiry, or simply want to say hello — we'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div>
                <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">Email</p>
                <p className="font-body text-foreground">hello@maison.studio</p>
              </div>
              <div>
                <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">Location</p>
                <p className="font-body text-foreground">Portland, Oregon</p>
              </div>
              <div>
                <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">Hours</p>
                <p className="font-body text-foreground">Mon — Fri, 10am — 6pm PST</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card p-12 rounded-sm text-center"
              >
                <h2 className="font-display text-2xl text-foreground mb-3">Thank you</h2>
                <p className="font-body text-muted-foreground">We'll be in touch soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Message</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors resize-none placeholder:text-muted-foreground/50"
                    placeholder="Tell us what's on your mind..."
                  />
                </div>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full bg-primary text-primary-foreground font-body text-sm tracking-widest uppercase py-3 rounded-sm hover:opacity-90 transition-opacity mt-4"
                >
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
