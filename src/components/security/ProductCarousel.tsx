import { motion, AnimatePresence } from "framer-motion"
import type { Product } from "@/data/securityProducts"
import { useState } from "react"

interface ProductCarouselProps {
  products: Product[]
  onAddToQuote: (product: Product) => void
}

export function ProductCarousel({ products, onAddToQuote }: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [addingProduct, setAddingProduct] = useState<string | null>(null)

  const nextProduct = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length)
  }

  const prevProduct = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length)
  }

  const handleAddToQuote = async (product: Product) => {
    setAddingProduct(product.id)
    setTimeout(() => {
      onAddToQuote(product)
      setAddingProduct(null)
    }, 300)
  }

  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-black/20 rounded-lg border border-gold/20">
        <p className="text-white/60 font-light">Sélectionnez une catégorie pour voir les produits</p>
      </div>
    )
  }

  const currentProduct = products[currentIndex]

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -50, scale: 0.95 }}
          transition={{ 
            duration: 0.5,
            ease: [0.6, -0.05, 0.01, 0.99] as const,
          }}
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 25px 50px -12px rgba(212, 175, 55, 0.5)",
          }}
          className="bg-gradient-to-br from-[#f4d03f] to-gold rounded-lg p-8 shadow-2xl"
        >
          {/* Icône sécurité */}
          <motion.div 
            className="flex justify-center mb-6"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
          >
            <motion.div 
              className="w-16 h-16 bg-black/20 rounded-full flex items-center justify-center"
              whileHover={{ 
                scale: 1.1,
                rotate: 360,
                transition: { duration: 0.6 },
              }}
            >
              <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Titre */}
          <motion.h3 
            className="text-2xl font-light text-black mb-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {currentProduct.name}
          </motion.h3>

          {/* Description */}
          <motion.p 
            className="text-black/80 font-light mb-6 text-center leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {currentProduct.description}
          </motion.p>

          {/* Features */}
          {currentProduct.features && (
            <motion.ul 
              className="space-y-2 mb-6"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
            >
              {currentProduct.features.map((feature, idx) => (
                <motion.li 
                  key={idx} 
                  className="flex items-center space-x-2 text-black/70 text-sm"
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.svg 
                    className="w-4 h-4 text-black" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                      delay: 0.5 + idx * 0.1,
                    }}
                  >
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </motion.svg>
                  <span>{feature}</span>
                </motion.li>
              ))}
            </motion.ul>
          )}

          {/* Prix */}
          <motion.div 
            className="text-center mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.6,
            }}
          >
            <motion.p 
              className="text-3xl font-light text-black"
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              {currentProduct.price.toLocaleString()} FCFA
            </motion.p>
          </motion.div>

          {/* Actions */}
          <div className="flex items-center justify-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleAddToQuote(currentProduct)}
              disabled={addingProduct === currentProduct.id}
              className={`
                w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                ${addingProduct === currentProduct.id
                  ? "bg-green-500"
                  : "bg-black text-gold hover:bg-black/80"
                }
              `}
            >
              {addingProduct === currentProduct.id ? (
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                <span className="text-2xl">+</span>
              )}
            </motion.button>
            
            <a
              href="#"
              className="text-black hover:underline font-light text-sm"
            >
              &gt;&gt; Plus d'infos
            </a>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      {products.length > 1 && (
        <>
          <motion.button
            onClick={prevProduct}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/80 text-gold rounded-full flex items-center justify-center hover:bg-black transition-colors z-10"
            aria-label="Précédent"
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.svg 
              className="w-6 h-6" 
              fill="currentColor" 
              viewBox="0 0 24 24"
              animate={{ x: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </motion.svg>
          </motion.button>
          <motion.button
            onClick={nextProduct}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/80 text-gold rounded-full flex items-center justify-center hover:bg-black transition-colors z-10"
            aria-label="Suivant"
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.svg 
              className="w-6 h-6" 
              fill="currentColor" 
              viewBox="0 0 24 24"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </motion.svg>
          </motion.button>
          
          {/* Indicateurs */}
          <motion.div 
            className="flex justify-center space-x-2 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {products.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`
                  h-2 rounded-full transition-all
                  ${idx === currentIndex ? "bg-gold w-8" : "bg-gold/30 w-2"}
                `}
                aria-label={`Aller au produit ${idx + 1}`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  width: idx === currentIndex ? 32 : 8,
                  opacity: idx === currentIndex ? 1 : 0.5,
                }}
                transition={{ duration: 0.3 }}
              />
            ))}
          </motion.div>
        </>
      )}
    </div>
  )
}
