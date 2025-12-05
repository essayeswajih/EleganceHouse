"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Search, ChevronDown } from "lucide-react"
import { useCart } from "@/context/cart-context"

export default function CollectionsPageContent() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [sortBy, setSortBy] = useState("featured")
  const [showPriceFilter, setShowPriceFilter] = useState(false)
  const { addToCart } = useCart()

  const categories = [
    { id: "all", label: "Toutes les Collections", icon: "✦" },
    { id: "robes", label: "Robes", icon: "👗" },
    { id: "accessoires", label: "Accessoires", icon: "💼" },
    { id: "tailoring", label: "Couture sur Mesure", icon: "✂️" },
    { id: "limited", label: "Édition Limitée", icon: "🏆" },
  ]

  const products = [
    {
      id: "1",
      category: "robes",
      title: "Robe de Soirée Soie",
      price: 2500,
      image: "/luxury-silk-gown-black-elegant.jpg",
    },
    {
      id: "2",
      category: "robes",
      title: "Robe de Haute Couture",
      price: 3200,
      image: "/luxury-couture-dress-elegant.jpg",
    },
    {
      id: "3",
      category: "robes",
      title: "Robe de Gala Exclusive",
      price: 3800,
      image: "/luxury-fashion-model-black-and-white.jpg",
    },
    {
      id: "4",
      category: "accessoires",
      title: "Pochette Élégante",
      price: 1200,
      image: "/luxury-leather-clutch-gold.jpg",
    },
    {
      id: "5",
      category: "accessoires",
      title: "Talons Haute Couture",
      price: 950,
      image: "/luxury-designer-heels-black.jpg",
    },
    {
      id: "6",
      category: "accessoires",
      title: "Bijoux de Prestige",
      price: 2000,
      image: "/luxury-jewelry-elegant.jpg",
    },
    {
      id: "7",
      category: "tailoring",
      title: "Veste Sur Mesure",
      price: 1800,
      image: "/luxury-tailored-jacket-minimalist.jpg",
    },
    {
      id: "8",
      category: "tailoring",
      title: "Costume Personnalisé",
      price: 2200,
      image: "/luxury-bespoke-suit.jpg",
    },
    {
      id: "9",
      category: "tailoring",
      title: "Pantalon Haute Couture",
      price: 850,
      image: "/luxury-haute-couture-pants.jpg",
    },
    {
      id: "10",
      category: "limited",
      title: "Manteau Cachemire Édition Limitée",
      price: 2100,
      image: "/luxury-cashmere-coat-white.jpg",
    },
    {
      id: "11",
      category: "limited",
      title: "Robe Exclusive Numérotée",
      price: 4500,
      image: "/luxury-exclusive-numbered-dress.jpg",
    },
    {
      id: "12",
      category: "limited",
      title: "Collection Capsule Prestige",
      price: 3500,
      image: "/luxury-capsule-collection.jpg",
    },
  ]

  const filtered = products
    .filter((p) => (selectedCategory === "all" ? true : p.category === selectedCategory))
    .filter((p) => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

  if (sortBy === "price-low") filtered.sort((a, b) => a.price - b.price)
  if (sortBy === "price-high") filtered.sort((a, b) => b.price - a.price)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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
    <>
      <section className="relative pt-32 pb-16 px-4 md:px-8 bg-black">
        <div className="absolute inset-0 bg-black/40 opacity-60"></div>
        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-serif font-normal tracking-tight mb-6 text-white">
              Nos Collections
            </h1>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-accent mx-auto mb-8"
            ></motion.div>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
              Explorez notre sélection complète de haute couture, du prêt-à-porter de luxe aux créations sur mesure
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 px-4 md:px-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Rechercher une pièce..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            {/* Price Filter */}
            <div className="relative">
              <motion.button
                onClick={() => setShowPriceFilter(!showPriceFilter)}
                className="flex items-center gap-2 px-4 py-2 border border-border hover:border-accent transition-colors"
              >
                Prix: {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()} €
                <ChevronDown size={16} className={`transition-transform ${showPriceFilter ? "rotate-180" : ""}`} />
              </motion.button>
              {showPriceFilter && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-0 mt-2 bg-card border border-border p-4 rounded-lg z-10 w-64 shadow-lg"
                >
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex gap-4 mt-4 text-sm">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number.parseInt(e.target.value), priceRange[1]])}
                      className="w-1/2 px-2 py-1 border border-border"
                    />
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
                      className="w-1/2 px-2 py-1 border border-border"
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-border bg-card text-foreground focus:outline-none focus:ring-1 focus:ring-accent"
            >
              <option value="featured">À la Une</option>
              <option value="price-low">Prix: Bas à Haut</option>
              <option value="price-high">Prix: Haut à Bas</option>
            </select>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 px-4 md:px-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-3 justify-center md:justify-start"
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 text-sm tracking-widest font-medium transition-all duration-300 border ${
                  selectedCategory === category.id
                    ? "bg-accent text-accent-foreground border-accent"
                    : "border-border text-foreground hover:border-accent hover:text-accent"
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-32 px-4 md:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-8"
          >
            {filtered.map((product) => (
              <motion.div key={product.id} variants={itemVariants} className="group cursor-pointer">
                <motion.div
                  className="relative aspect-[3/4] bg-muted overflow-hidden mb-6"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={product.image || "/placeholder.svg?height=400&width=300&query=luxury fashion"}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center"
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        addToCart({
                          id: product.id,
                          title: product.title,
                          price: product.price,
                          image: product.image,
                          category: product.category,
                        })
                      }
                      className="px-8 py-3 bg-accent text-accent-foreground text-sm tracking-widest font-medium hover:bg-accent/90 transition-all"
                    >
                      AJOUTER AU PANIER
                    </motion.button>
                  </motion.div>
                </motion.div>
                <h3 className="text-lg font-serif tracking-wide mb-2">{product.title}</h3>
                <p className="text-accent font-medium tracking-wide mb-4">{product.price.toLocaleString()} €</p>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="#"
                  className="inline-flex items-center text-sm tracking-widest font-medium text-foreground hover:text-accent gap-2 transition-all"
                >
                  DÉTAILS
                  <span>→</span>
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">Aucun produit ne correspond à votre recherche</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
