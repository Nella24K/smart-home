import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Hero } from "@/components/Hero"
import { VideoPlayer } from "@/components/security/VideoPlayer"
import { FeatureList } from "@/components/security/FeatureList"
import { ProductList } from "@/components/security/ProductList"
import { PriceCalculator } from "@/components/security/PriceCalculator"
import { QuoteSummary } from "@/components/security/QuoteSummary"
import { QuoteForm } from "@/components/security/QuoteForm"
import type { Product, Currency } from "@/data/comfortProducts"
import { comfortCategories, categoryMapping } from "@/data/comfortProducts"

const featureItems = [
  "Système de contrôle d'éclairage intelligent",
  "Système d'escalier lumineux intelligent",
  "Système de contrôle de prise intelligent",
  "Système de volet roulant motorisé intelligent",
  "Système de store motorisé intelligent",
  "Système de rideau motorisé intelligent",
  "Système de commande universelle intelligent",
  "Système Multiroom audio intelligent",
  "ventes de leds lumineuses",
  "ventes de leds de 5 metres",
  "Système de contrôle du domicile intelligent",
  "Système de robot nettoyeur intelligent"
]

// Interface pour gérer les quantités de produits
interface ProductWithQuantity {
  product: Product
  quantity: number
}

export function ConfortPlus() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedProducts, setSelectedProducts] = useState<ProductWithQuantity[]>([])
  const [currency, setCurrency] = useState<Currency>("FCFA")
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  // Trouver la catégorie sélectionnée
  const currentCategory = useMemo(() => {
    if (!selectedCategory) return null
    return comfortCategories.find(cat => {
      const categoryId = categoryMapping[selectedCategory.toLowerCase()] || selectedCategory
      return cat.id === categoryId
    })
  }, [selectedCategory])

  // Produits de la catégorie sélectionnée
  const categoryProducts = currentCategory?.products || []

  // Prix total
  const totalPrice = useMemo(() => {
    return selectedProducts.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  }, [selectedProducts])

  const handleCategorySelect = (categoryName: string) => {
    const categoryId = categoryMapping[categoryName.toLowerCase()] || categoryName.toLowerCase().replace(/\s+/g, "-")
    setSelectedCategory(categoryId)
  }

  const handleAddToQuote = (product: Product) => {
    const existingIndex = selectedProducts.findIndex(p => p.product.id === product.id)
    if (existingIndex >= 0) {
      // Si le produit existe déjà, augmenter la quantité
      const updated = [...selectedProducts]
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + 1
      }
      setSelectedProducts(updated)
    } else {
      // Sinon, ajouter le produit avec quantité 1
      setSelectedProducts([...selectedProducts, { product, quantity: 1 }])
    }
  }

  const handleRemoveProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter(p => p.product.id !== productId))
  }

  const handleRequestQuote = () => {
    setIsQuoteFormOpen(true)
  }

  const handleReset = () => {
    setSelectedProducts([])
    setSelectedCategory(null)
  }

  return (
    <div className="pt-20">
      <Hero
        title="Confort Plus"
        subtitle="Bien-être & Élégance"
        slogan="Créez un environnement où le confort rencontre l'élégance. Des solutions domotiques qui transforment votre quotidien en expérience de luxe."
        backgroundImage="/images/hero-3-innovation.jpg.jpg"
        className=""
      />
      
      {/* Section Premium */}
      <motion.div 
        className="min-h-screen bg-black py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-[40%_60%] gap-8 mb-12">
            {/* Colonne Gauche */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] as const }}
            >
              {/* Vidéo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <VideoPlayer />
              </motion.div>

              {/* Liste cliquable */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h3 className="text-white text-xl font-light mb-4">Systèmes Disponibles</h3>
                <FeatureList
                  items={featureItems}
                  selectedCategory={selectedCategory}
                  onSelect={handleCategorySelect}
                  categoryMapping={categoryMapping}
                />h
              </motion.div>
            </motion.div>

            {/* Colonne Droite - Liste Verticale */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] as const }}
            >
              <ProductList
                products={categoryProducts}
                onAddToQuote={handleAddToQuote}
                selectedProducts={selectedProducts}
              />
            </motion.div>
          </div>

          {/* Bandeau Prix + Calculateur - Sticky juste avant le récapitulatif */}
          <motion.div 
            className="sticky top-20 bg-black/95 backdrop-blur-lg border-t border-b border-gold/50 py-4 shadow-lg z-30 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <motion.div 
                className="text-white font-light text-lg"
                animate={{ 
                  scale: [1, 1.02, 1],
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                Votre système de confort premium pour :{" "}
                <motion.span 
                  className="text-gold-500 text-2xl ml-2"
                  animate={{ 
                    textShadow: [
                      "0 0 10px rgba(212, 175, 55, 0.5)",
                      "0 0 20px rgba(212, 175, 55, 0.8)",
                      "0 0 10px rgba(212, 175, 55, 0.5)",
                    ],
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  {totalPrice.toLocaleString()} FCFA
                </motion.span>
              </motion.div>
              <PriceCalculator
                totalPrice={totalPrice}
                currency={currency}
                onCurrencyChange={setCurrency}
              />
            </div>
          </motion.div>

          {/* Récapitulatif - Pleine largeur */}
          <div className="w-full">
            <QuoteSummary
              selectedProducts={selectedProducts}
              onRemove={handleRemoveProduct}
              totalPrice={totalPrice}
              onRequestQuote={handleRequestQuote}
            />
          </div>
        </div>
      </motion.div>

      {/* Formulaire de Devis */}
      <QuoteForm
        isOpen={isQuoteFormOpen}
        onClose={() => setIsQuoteFormOpen(false)}
        selectedProducts={selectedProducts}
        totalPrice={totalPrice}
        currency={currency}
        onReset={handleReset}
      />
    </div>
  )
}
