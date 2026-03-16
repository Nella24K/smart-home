import { motion } from "framer-motion"
import type { Product } from "@/data/securityProducts"

interface ProductWithQuantity {
  product: Product
  quantity: number
}

interface QuoteSummaryProps {
  selectedProducts: ProductWithQuantity[]
  onRemove: (productId: string) => void
  totalPrice: number
  onRequestQuote: () => void
}

export function QuoteSummary({ selectedProducts, onRemove, totalPrice, onRequestQuote }: QuoteSummaryProps) {
  return (
    <div className="bg-white/5 border border-gold/30 rounded-lg p-6 w-full shadow-lg backdrop-blur-sm">
      <h3 className="text-xl font-light text-white mb-4">Récapitulatif</h3>
      
      {selectedProducts.length === 0 ? (
        <p className="text-white/70 text-sm font-light">Aucun produit sélectionné</p>
      ) : (
        <>
          <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
            {selectedProducts.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-start justify-between p-3 bg-white/5 rounded-lg border border-white/10"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-white text-sm font-light">{item.product.name}</p>
                    {item.quantity > 1 && (
                      <span className="text-gold-400 text-xs bg-gold/20 px-2 py-0.5 rounded">
                        x{item.quantity}
                      </span>
                    )}
                  </div>
                  <p className="text-gold-400 text-xs">
                    {item.product.price.toLocaleString()} FCFA
                    {item.quantity > 1 && (
                      <span className="text-white/60 ml-1">
                        ({(item.product.price * item.quantity).toLocaleString()} FCFA)
                      </span>
                    )}
                  </p>
                </div>
                <button
                  onClick={() => onRemove(item.product.id)}
                  className="text-white/70 hover:text-red-400 transition-colors ml-2"
                  aria-label="Retirer"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </motion.div>
            ))}
          </div>
          
          <div className="border-t border-gold/20 pt-4 mb-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white font-light">Total :</span>
              <span className="text-gold-400 text-2xl font-light">
                {totalPrice.toLocaleString()} FCFA
              </span>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRequestQuote}
            className="w-full bg-gradient-to-r from-gold to-gold/80 text-black py-3 rounded-lg font-light hover:from-gold/90 hover:to-gold/70 transition-all duration-300"
          >
            Demander un devis
          </motion.button>
        </>
      )}
    </div>
  )
}
