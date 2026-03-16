import { motion } from "framer-motion"
import { CinemaHeader } from "@/components/CinemaHeader"
import { Hero } from "@/components/Hero"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

export function CinemaPrive() {
  const { ref: ref1, isVisible: isVisible1 } = useScrollAnimation({ threshold: 0.2 })
  const { ref: ref2, isVisible: isVisible2 } = useScrollAnimation({ threshold: 0.2 })
  const { ref: ref3, isVisible: isVisible3 } = useScrollAnimation({ threshold: 0.2 })

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Effet de particules dorées animées en arrière-plan */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(20)].map((_, i) => {
          const randomX = Math.random() * 100
          const randomY = Math.random() * 100
          const randomDelay = Math.random() * 2
          const randomDuration = Math.random() * 3 + 2
          
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-gold/30 rounded-full"
              initial={{
                x: `${randomX}vw`,
                y: `${randomY}vh`,
                opacity: 0,
              }}
              animate={{
                y: [`${randomY}vh`, `${(randomY + 30) % 100}vh`],
                opacity: [0, 0.5, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: randomDuration,
                repeat: Infinity,
                delay: randomDelay,
                ease: "easeInOut",
              }}
            />
          )
        })}
      </div>

      <CinemaHeader />
      
      <div className="pt-20 relative z-10">
        {/* Hero 1 - Section principale avec animations */}
        <motion.div
          ref={ref1}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible1 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Hero
            title="Cinéma Privé"
            subtitle="Expérience Cinématographique"
            slogan="Transformez votre espace en véritable salle de cinéma. Une expérience immersive et luxueuse dans le confort de votre domicile."
            backgroundImage="/images/hero-1.jpg.jpg"
            className="mb-12"
            showBrandOverlay={false}
          />
        </motion.div>

        {/* Ligne de séparation dorée animée */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent my-16"
          style={{ transformOrigin: "center" }}
        />

        {/* Hero 2 - Section Équipements avec animations */}
        <motion.div
          ref={ref2}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible2 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Hero
            title="Équipements Premium"
            subtitle="Technologie de Pointe"
            slogan="Écrans 4K, systèmes audio surround, sièges motorisés. Tout ce qu'il faut pour une expérience cinématographique exceptionnelle."
            backgroundImage="/images/hero-2-securite.jpg.jpg"
            discoverButtonLink="/cinema-prive#equipements"
            className="my-12"
          />
        </motion.div>

        {/* Ligne de séparation dorée animée */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent my-16"
          style={{ transformOrigin: "center" }}
        />

        {/* Hero 3 - Section Réalisations avec animations */}
        <motion.div
          ref={ref3}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible3 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Hero
            title="Nos Réalisations"
            subtitle="Projets d'Excellence"
            slogan="Découvrez nos installations de cinéma privé réalisées pour des clients exigeants. Chaque projet est unique et sur mesure."
            backgroundImage="/images/hero-3-innovation.jpg.jpg"
            discoverButtonLink="/cinema-prive#realisations"
            className="mt-12"
          />
        </motion.div>

        {/* Effet de brillance dorée en bas de page */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="relative h-32 overflow-hidden"
        >
          <motion.div
            animate={{
              background: [
                "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.2) 0%, transparent 70%)",
                "radial-gradient(circle at 30% 50%, rgba(212,175,55,0.3) 0%, transparent 70%)",
                "radial-gradient(circle at 70% 50%, rgba(212,175,55,0.2) 0%, transparent 70%)",
                "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.2) 0%, transparent 70%)",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0"
          />
        </motion.div>
      </div>
    </motion.div>
  )
}
