import { motion } from "framer-motion"
import { Link } from "react-router-dom"

export function APropos() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99] as const,
      },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99] as const,
      },
    },
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
        >
          {/* Photo à gauche */}
          <motion.div
            variants={imageVariants}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-md">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative overflow-hidden rounded-3xl shadow-2xl"
              >
                {/* Image - Remplacez "/images/josue-kobenan.jpg" par le chemin de votre vraie photo */}
                <img
                  src="/images/josue-kobenan.jpg"
                  alt="Josué Kobenan - Fondateur de Ma Maison Connectée CI"
                  className="w-full h-full object-cover aspect-[3/4]"
                  onError={(e) => {
                    // Si l'image n'existe pas, affiche un placeholder élégant
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const placeholder = target.nextElementSibling as HTMLElement
                    if (placeholder) placeholder.style.display = 'flex'
                  }}
                />
                {/* Placeholder élégant si l'image n'existe pas */}
                <div className="hidden aspect-[3/4] bg-gradient-to-br from-gold/10 via-gray-100 to-gold/5 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center mb-4">
                    <svg className="w-12 h-12 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="text-gray-500 text-sm font-light">Photo de Josué Kobenan</span>
                  <span className="text-gray-400 text-xs mt-2">Ajoutez l'image dans /public/images/josue-kobenan.jpg</span>
                </div>
                {/* Overlay doré subtil */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent pointer-events-none"></div>
              </motion.div>
              {/* Ligne décorative dorée en bas */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-6 h-[2px] bg-gradient-to-r from-transparent via-gold/60 to-transparent"
              ></motion.div>
            </div>
          </motion.div>

          {/* Texte à droite */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Titre */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extralight text-black mb-2"
            >
              <span className="text-gold-700">Josué KOBENAN</span>
            </motion.h1>

            {/* Sous-titre */}
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-700 font-light mb-8"
            >
              Fondateur de Ma Maison Connectée CI
            </motion.p>

            {/* Paragraphes */}
            <motion.div variants={itemVariants} className="space-y-6 text-gray-900 leading-relaxed">
              <p className="text-base md:text-lg">
                <span className="font-semibold text-black">Josué KOBENAN</span>, jeune entrepreneur ivoirien, est le fondateur de <span className="text-gold-700 font-medium">Ma Maison Connectée CI</span>, une entreprise de domotique créée le <span className="font-medium">8 juillet 2022</span> à Abidjan.
              </p>

              <p className="text-base md:text-lg">
                Sa vision : <span className="text-gold-700 font-medium">moderniser l'expérience résidentielle</span> grâce à des technologies intelligentes qui améliorent le confort, renforcent la sécurité et optimisent l'efficacité énergétique des habitations.
              </p>

              <p className="text-base md:text-lg">
                Polyvalente et orientée innovation, l'entreprise déploie des solutions sur mesure, adaptées aussi bien aux maisons en construction qu'aux logements déjà habités. Qu'il s'agisse d'une maison économe, sécurisée ou totalement automatisée, chaque projet est personnalisé selon les besoins du client.
              </p>

              <p className="text-base md:text-lg">
                <span className="text-gold-700 font-medium">Ma Maison Connectée CI</span> fait converger technologie, bien-être et simplicité pour imaginer le futur du foyer connecté.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Ligne décorative dorée en bas de la page */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 h-[3px] bg-gradient-to-r from-transparent via-gold/60 to-transparent shadow-lg shadow-gold/20"
        ></motion.div>
      </div>
    </motion.div>
  )
}
