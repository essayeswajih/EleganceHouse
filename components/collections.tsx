"use client"

import { motion } from "framer-motion"

export default function Collections() {
  const products = [
    {
      title: "Robe de Soirée Soie",
      price: "2 500 €",
      image: "/luxury-silk-gown-black-elegant.jpg",
    },
    {
      title: "Veste Sur Mesure",
      price: "1 800 €",
      image: "/luxury-tailored-jacket-minimalist.jpg",
    },
    {
      title: "Pochette Élégante",
      price: "1 200 €",
      image: "/luxury-leather-clutch-gold.jpg",
    },
    {
      title: "Robe de Haute Couture",
      price: "3 200 €",
      image: "/luxury-couture-dress-elegant.jpg",
    },
    {
      title: "Talons Haute Couture",
      price: "950 €",
      image: "/luxury-designer-heels-black.jpg",
    },
    {
      title: "Manteau Cachemire",
      price: "2 100 €",
      image: "/luxury-cashmere-coat-white.jpg",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="collections" className="py-20 md:py-32 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-normal tracking-tight mb-4">Nos Collections</h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="h-1 bg-accent"
          ></motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {products.map((product, idx) => (
            <motion.div key={idx} variants={itemVariants} className="group cursor-pointer">
              <motion.div
                className="relative aspect-[3/4] bg-muted overflow-hidden mb-6"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/20 flex items-center justify-center"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-accent text-accent-foreground text-sm tracking-widest font-medium"
                  >
                    AJOUTER
                  </motion.button>
                </motion.div>
              </motion.div>
              <h3 className="text-lg font-serif tracking-wide mb-2">{product.title}</h3>
              <p className="text-accent font-medium tracking-wide mb-4">{product.price}</p>
              <motion.a
                whileHover={{ x: 5 }}
                href="#"
                className="inline-flex items-center text-sm tracking-widest font-medium text-foreground hover:text-accent gap-2 transition-all"
              >
                VOIR ARTICLE
                <span>→</span>
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
