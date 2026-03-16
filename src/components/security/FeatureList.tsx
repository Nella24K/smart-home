import { motion } from "framer-motion"
import { useState } from "react"

interface FeatureListProps {
  items: string[]
  selectedCategory: string | null
  onSelect: (category: string) => void
  categoryMapping?: Record<string, string>
}

export function FeatureList({ items, selectedCategory, onSelect, categoryMapping = {} }: FeatureListProps) {
  const [clickedIndex, setClickedIndex] = useState<number | null>(null)

  const handleClick = (item: string, index: number) => {
    setClickedIndex(index)
    onSelect(item)
    // Ne pas réinitialiser immédiatement - laisser la sélection active
    // Le bouton restera rempli tant que l'élément est sélectionné
  }

  if (!items || items.length === 0) {
    return (
      <div className="text-white/60 text-sm font-light">
        Aucun système disponible
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        // Utiliser le mapping pour obtenir le bon ID de catégorie
        const categoryId = categoryMapping[item.toLowerCase()] || item.toLowerCase().replace(/\s+/g, "-")
        const isSelected = selectedCategory === categoryId
        const isClicked = clickedIndex === index
        
        
        return (
          <motion.div
            key={item}
            initial={{ opacity: 0, x: -20 }}
            animate={{ 
              opacity: 1, 
              x: 0,
              ...(isClicked ? {
                scale: [1, 1.05, 1],
              } : {})
            }}
            transition={{ 
              delay: index * 0.05,
              duration: 0.5,
              ease: [0.6, -0.05, 0.01, 0.99] as const,
            }}
            whileHover={{ 
              scale: 1.02,
              x: 5,
            }}
            whileTap={{ 
              scale: 0.95,
            }}
            onClick={() => handleClick(item, index)}
            style={{
              boxShadow: isClicked ? "0 0 20px rgba(212, 175, 55, 0.6)" : undefined,
            }}
            className={`
              relative flex items-center space-x-3 p-4 rounded-lg cursor-pointer transition-all duration-300
              ${isSelected 
                ? "bg-gradient-to-r from-gold/20 to-gold/10 border-2 border-gold shadow-xl shadow-gold/30" 
                : "bg-white/5 border-2 border-white/20 hover:bg-white/10 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/20"
              }
            `}
          >
            {/* Effet de glow doré animé pour l'élément sélectionné */}
            {isSelected && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-gold/20 via-gold/10 to-gold/20"
                style={{ zIndex: 0 }}
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}

            {/* Animation dorée au clic */}
            {isClicked && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-gold/30"
                style={{ zIndex: 0 }}
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ 
                  scale: [0, 1.2, 1.5],
                  opacity: [0.8, 0.4, 0],
                }}
                transition={{ duration: 0.6 }}
              />
            )}

            {/* Indicateur doré pour l'élément sélectionné - Toujours visible */}
            <div 
              className="relative w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 border-2 overflow-hidden"
              style={{ 
                zIndex: 10,
                borderColor: (isSelected || isClicked) ? "#d4af37" : "#9ca3af",
                backgroundColor: (!isSelected && !isClicked) ? "#e5e7eb" : "transparent"
              }}
            >
              {/* Remplissage doré animé - Se remplit immédiatement au clic OU quand sélectionné */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-gold to-gold/80 rounded-full"
                initial={false}
                animate={(isSelected || isClicked) ? { 
                  scale: 1,
                  opacity: 1
                } : { 
                  scale: 0,
                  opacity: 0
                }}
                transition={{ 
                  type: "spring",
                  stiffness: 500,
                  damping: 30,
                  duration: 0.4
                }}
              />
              
              {/* Coche blanche - Apparaît après le remplissage */}
              <motion.div
                className="relative z-10 flex items-center justify-center"
                initial={false}
                animate={(isSelected || isClicked) ? { 
                  opacity: 1,
                  scale: 1
                } : { 
                  opacity: 0,
                  scale: 0
                }}
                transition={{ 
                  duration: 0.2,
                  delay: (isSelected || isClicked) ? 0.15 : 0
                }}
              >
                {(isSelected || isClicked) && (
                  <svg 
                    className="w-4 h-4 text-white" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                  >
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </motion.div>
            </div>

            <motion.span 
              className={`
                relative font-light text-sm uppercase tracking-wide
                ${isSelected ? "text-gold-400 font-medium" : "text-white"}
              `}
              style={{ zIndex: 10 }}
              animate={isSelected ? {
                letterSpacing: ["0.05em", "0.08em", "0.05em"],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {item}
            </motion.span>

            {/* Ligne dorée animée en bas pour l'élément sélectionné */}
            {isSelected && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
