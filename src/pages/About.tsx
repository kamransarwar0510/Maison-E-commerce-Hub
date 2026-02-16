import { motion } from "framer-motion";
import aboutHero from "@/assets/about-hero.jpg";

const About = () => {
  return (
    <main className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="container-page py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="font-display text-4xl md:text-6xl text-foreground mb-6">
            About <em>Maison</em>
          </h1>
          <p className="font-body text-muted-foreground leading-relaxed text-lg">
            We are a studio and shop dedicated to curating objects that bring warmth, beauty, and intention into everyday life.
          </p>
        </motion.div>
      </section>

      {/* Image */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="container-page pb-16"
      >
        <div className="aspect-[16/7] overflow-hidden rounded-sm">
          <img src={aboutHero} alt="Maison studio" className="w-full h-full object-cover" />
        </div>
      </motion.section>

      {/* Story */}
      <section className="container-page pb-20 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-6">Our Story</h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Maison was born from a belief that the objects we surround ourselves with shape how we feel. We seek out artisans who share our reverence for natural materials, traditional techniques, and unhurried craftsmanship.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Every piece in our collection has been touched by human hands — shaped, poured, woven, or carved with care and intention. We don't follow trends. We choose things that last.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl md:text-3xl text-foreground mb-6">Our Values</h2>
            <div className="space-y-6">
              {[
                { title: "Craftsmanship", desc: "We partner with makers who honor traditional techniques and take pride in every detail." },
                { title: "Sustainability", desc: "Natural materials, ethical sourcing, and minimal packaging are non-negotiables." },
                { title: "Intention", desc: "Less but better. We curate only what we truly believe enriches daily life." },
              ].map((v) => (
                <div key={v.title}>
                  <h3 className="font-display text-lg text-foreground mb-1">{v.title}</h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;
