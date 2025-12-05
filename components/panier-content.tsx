"use client"

import { motion } from "framer-motion"
import { Trash2, Plus, Minus } from "lucide-react"
import { useCart } from "@/context/cart-context"
import Link from "next/link"

export default function PanierContent() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <section className="min-h-screen pt-32 pb-20 px-4 md:px-8 bg-background">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-7xl font-serif font-normal tracking-tight mb-6">Mon Panier</h1>
            <p className="text-lg text-muted-foreground mb-12">Votre panier est vide</p>
            <Link href="/collections">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-accent text-accent-foreground text-sm tracking-widest font-medium"
              >
                DÉCOUVRIR NOS COLLECTIONS
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="min-h-screen pt-32 pb-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-serif font-normal tracking-tight mb-12"
        >
          Mon Panier
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="space-y-6"
            >
              {items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-6 pb-6 border-b border-border"
                >
                  {/* Product Image */}
                  <div className="w-24 h-32 bg-muted overflow-hidden flex-shrink-0">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-serif tracking-wide mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 capitalize">{item.category}</p>
                    <p className="text-accent font-medium text-lg">{item.price.toLocaleString()} €</p>
                  </div>

                  {/* Quantity and Remove */}
                  <div className="flex flex-col items-end gap-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 hover:bg-muted rounded transition-colors"
                    >
                      <Trash2 size={18} className="text-destructive" />
                    </motion.button>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 border border-border rounded">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1"
                      >
                        <Minus size={16} />
                      </motion.button>
                      <span className="px-4 py-1 text-sm font-medium">{item.quantity}</span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1"
                      >
                        <Plus size={16} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Order Summary */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:sticky lg:top-32">
            <div className="bg-card border border-border p-8 space-y-6">
              <h2 className="text-2xl font-serif font-normal">Résumé de Commande</h2>

              <div className="space-y-3 pt-6 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span>Sous-total</span>
                  <span>{total.toLocaleString()} €</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Frais de port</span>
                  <span className="text-accent">Gratuit</span>
                </div>
                <div className="flex justify-between font-serif text-lg pt-3 border-t border-border">
                  <span>Total</span>
                  <span className="text-accent">{total.toLocaleString()} €</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-accent text-accent-foreground py-3 text-sm tracking-widest font-medium hover:bg-accent/90 transition-all"
              >
                PROCÉDER AU PAIEMENT
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={clearCart}
                className="w-full border border-border text-foreground py-3 text-sm tracking-widest font-medium hover:border-accent hover:text-accent transition-all"
              >
                VIDER LE PANIER
              </motion.button>

              <Link href="/collections" className="block">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full border border-border text-foreground py-3 text-sm tracking-widest font-medium hover:border-accent hover:text-accent transition-all"
                >
                  CONTINUER SHOPPING
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
