import { motion } from "framer-motion"
import type { Product } from "@/data/securityProducts"

interface ProductListProps {
  products: Product[]
  onAddToQuote: (product: Product) => void
  selectedProducts?: { product: Product; quantity: number }[]
}

export function ProductList({ products, onAddToQuote, selectedProducts = [] }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-white/5 rounded-lg border border-gold/20">
        <p className="text-white/80 font-light">Sélectionnez une catégorie pour voir les produits</p>
      </div>
    )
  }

  const getProductQuantity = (productId: string) => {
    const item = selectedProducts.find(p => p.product.id === productId)
    return item ? item.quantity : 0
  }

  return (
    <div className="space-y-4">
      {products.map((product, index) => {
        const quantity = getProductQuantity(product.id)
        const isSelected = quantity > 0

        return (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ 
              duration: 0.4,
              delay: index * 0.1,
              ease: [0.6, -0.05, 0.01, 0.99] as const,
            }}
            className={`
              relative flex items-center gap-4 p-4 rounded-lg border transition-all duration-300
              ${isSelected 
                ? "bg-gradient-to-r from-gold/20 to-gold/10 border-gold/50 shadow-lg shadow-gold/20" 
                : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-gold/30"
              }
            `}
          >
            {/* Image du produit (placeholder si pas d'image) */}
            <div className="flex-shrink-0 w-20 h-20 bg-white/10 rounded-lg flex items-center justify-center border border-white/20">
              {product.image ? (
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover rounded-lg"
                  onError={(e) => {
                    // Si l'image ne charge pas, afficher un placeholder
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    target.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center text-white/40 text-xs">Image</div>'
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/40 text-xs font-light">
                  Image
                </div>
              )}
            </div>

            {/* Contenu de la carte */}
            <div className="flex-1 min-w-0">
              <h3 className={`
                text-lg font-light mb-1
                ${isSelected ? "text-white" : "text-white"}
              `}>
                {product.name}
              </h3>
              
              {/* Description ou informations supplémentaires */}
              <p className={`
                text-sm font-light mb-2
                ${isSelected ? "text-gray-200" : "text-gray-300"}
              `}>
                {product.description}
              </p>

              {/* Informations supplémentaires (facilement modifiables) */}
              {product.additionalInfo && (
                <p className={`
                  text-xs font-light mb-1
                  ${isSelected ? "text-gray-300" : "text-gray-400"}
                `}>
                  {product.additionalInfo}
                </p>
              )}

              {/* Coût supplémentaire */}
              {product.additionalCost && product.additionalCost > 0 && (
                <p className={`
                  text-sm font-light
                  ${isSelected ? "text-gold-400" : "text-gold-500"}
                `}>
                  +{product.additionalCost.toLocaleString()} FCFA
                </p>
              )}

              {/* Prix */}
              <p className={`
                text-base font-light mt-2
                ${isSelected ? "text-gold-400" : "text-gold-500"}
              `}>
                {product.price.toLocaleString()} FCFA
              </p>

              {/* Lien "Plus d'infos" */}
              <a
                href={product.moreInfoLink || "#"}
                className={`
                  text-xs font-light mt-2 inline-block hover:underline
                  ${isSelected ? "text-gray-200" : "text-gray-300"}
                `}
                onClick={(e) => {
                  if (product.moreInfoLink === "#" || !product.moreInfoLink) {
                    e.preventDefault()
                  }
                }}
              >
                &gt;&gt; Plus d'infos
              </a>
            </div>

            {/* Bouton "+" à droite */}
            <motion.button
              onClick={() => onAddToQuote(product)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`
                flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center 
                transition-all duration-300 font-light text-xl
                ${isSelected
                  ? "bg-gold text-black hover:bg-gold/80"
                  : "bg-gold/20 text-gold-400 border border-gold/30 hover:bg-gold/30"
                }
              `}
              title={`Ajouter ${product.name}`}
            >
              +
            </motion.button>

            {/* Badge quantité si le produit est sélectionné */}
            {quantity > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-gold rounded-full flex items-center justify-center border-2 border-gold"
              >
                <span className="text-xs font-light text-black">{quantity}</span>
              </motion.div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
