export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  icon?: string
  image?: string // Chemin vers l'image du produit (ex: "/images/climatisation-1.jpg")
  features?: string[]
  moreInfoLink?: string // Lien "Plus d'infos" (ex: "#" ou "https://...")
  // Informations supplémentaires facilement modifiables
  additionalInfo?: string // Texte supplémentaire affiché sur la carte (ex: "Distance recommandée : 390 à 430cm")
  additionalCost?: number // Coût supplémentaire à afficher (ex: +200 €)
}

export interface Category {
  id: string
  name: string
  products: Product[]
}

// Mapping des noms d'affichage vers les IDs de catégories
export const categoryMapping: Record<string, string> = {
  "système de contrôle d'éclairage intelligent": "controle-eclairage-intelligent",
  "système d'escalier lumineux intelligent": "escalier-lumineux-intelligent",
  "système de contrôle de prise intelligent": "controle-prise-intelligent",
  "système de volet roulant motorisé intelligent": "volet-roulant-motorise-intelligent",
  "système de store motorisé intelligent": "store-motorise-intelligent",
  "système de rideau motorisé intelligent": "rideau-motorise-intelligent",
  "système de commande universelle intelligent": "commande-universelle-intelligent",
  "système multiroom audio intelligent": "multiroom-audio-intelligent",
  "système cinématique intelligent": "cinematique-intelligent",
  "système de couverture de piscine intelligent": "couverture-piscine-intelligent",
  "système d'irrigation intelligent": "irrigation-intelligent",
  "système de contrôle du domicile intelligent": "controle-domicile-intelligent",
  "système de robot nettoyeur intelligent": "robot-nettoyeur-intelligent"
}

export const comfortCategories: Category[] = [
  {
    id: "controle-eclairage-intelligent",
    name: "Système de contrôle d'éclairage intelligent",
    products: [
      {
        id: "eclairage-1",
        name: "Contrôleur Éclairage LED RGB Premium",
        description: "16 millions de couleurs, contrôle par voix, scènes prédéfinies, gradation intelligente.",
        price: 1200000,
        category: "controle-eclairage-intelligent",
        features: ["RGB 16M couleurs", "Contrôle vocal", "Scènes prédéfinies", "Dimmable"],
        // image: "/images/eclairage-1.jpg",
        // moreInfoLink: "#",
      },
      {
        id: "eclairage-2",
        name: "Système Éclairage DALI Professionnel",
        description: "Contrôle DALI professionnel, gradation précise, gestion centralisée, économie d'énergie.",
        price: 3500000,
        category: "controle-eclairage-intelligent",
        features: ["DALI", "Gradation précise", "Gestion centralisée", "Économie d'énergie"],
      },
      {
        id: "eclairage-3",
        name: "Éclairage Extérieur Connecté",
        description: "Détection de mouvement, programmation automatique, résistant aux intempéries IP65.",
        price: 1800000,
        category: "controle-eclairage-intelligent",
        features: ["Détection mouvement", "Programmation auto", "IP65", "LED longue durée"],
      }
    ]
  },
  {
    id: "escalier-lumineux-intelligent",
    name: "Système d'escalier lumineux intelligent",
    products: [
      {
        id: "escalier-1",
        name: "Escalier LED Intelligent Premium",
        description: "Détection de mouvement, éclairage progressif, LED RGB, contrôle WiFi.",
        price: 2800000,
        category: "escalier-lumineux-intelligent",
        features: ["Détection mouvement", "Éclairage progressif", "LED RGB", "WiFi"],
      },
      {
        id: "escalier-2",
        name: "Marches LED Contrôlables",
        description: "Chaque marche indépendante, synchronisation, application mobile, design élégant.",
        price: 4500000,
        category: "escalier-lumineux-intelligent",
        features: ["Marches indépendantes", "Synchronisation", "Application mobile", "Design élégant"],
      },
      {
        id: "escalier-3",
        name: "Rampes LED Intelligentes",
        description: "Éclairage automatique, gradation douce, économie d'énergie, installation discrète.",
        price: 3200000,
        category: "escalier-lumineux-intelligent",
        features: ["Éclairage auto", "Gradation douce", "Économie énergie", "Installation discrète"],
      }
    ]
  },
  {
    id: "controle-prise-intelligent",
    name: "Système de contrôle de prise intelligent",
    products: [
      {
        id: "prise-1",
        name: "Prises Connectées WiFi Premium",
        description: "Contrôle à distance, programmation, suivi consommation, application mobile.",
        price: 450000,
        category: "controle-prise-intelligent",
        features: ["WiFi", "Contrôle à distance", "Programmation", "Suivi consommation"],
      },
      {
        id: "prise-2",
        name: "Multiprise Intelligente Connectée",
        description: "6 prises indépendantes, contrôle individuel, protection surtension, design moderne.",
        price: 850000,
        category: "controle-prise-intelligent",
        features: ["6 prises", "Contrôle individuel", "Protection surtension", "Design moderne"],
      },
      {
        id: "prise-3",
        name: "Prises Extérieures IP65",
        description: "Résistantes aux intempéries, contrôle WiFi, programmation, sécurité renforcée.",
        price: 750000,
        category: "controle-prise-intelligent",
        features: ["IP65", "WiFi", "Programmation", "Sécurité"],
      }
    ]
  },
  {
    id: "volet-roulant-motorise-intelligent",
    name: "Système de volet roulant motorisé intelligent",
    products: [
      {
        id: "volet-1",
        name: "Volet Roulant Motorisé Premium",
        description: "Motorisation silencieuse, contrôle WiFi, programmation automatique, sécurité renforcée.",
        price: 2500000,
        category: "volet-roulant-motorise-intelligent",
        features: ["Motorisation silencieuse", "WiFi", "Programmation auto", "Sécurité"],
      },
      {
        id: "volet-2",
        name: "Volet Roulant avec Détection Soleil",
        description: "Ouverture/fermeture automatique selon luminosité, économies d'énergie, application mobile.",
        price: 3200000,
        category: "volet-roulant-motorise-intelligent",
        features: ["Détection soleil", "Automatique", "Économies", "Application mobile"],
      },
      {
        id: "volet-3",
        name: "Volet Roulant Anti-Intrusion",
        description: "Sécurité renforcée, alarme intégrée, contrôle à distance, résistant aux intempéries.",
        price: 3800000,
        category: "volet-roulant-motorise-intelligent",
        features: ["Anti-intrusion", "Alarme intégrée", "Contrôle à distance", "Résistant"],
      }
    ]
  },
  {
    id: "store-motorise-intelligent",
    name: "Système de store motorisé intelligent",
    products: [
      {
        id: "store-1",
        name: "Store Motorisé Connecté Premium",
        description: "Ouverture/fermeture automatique, programmation, contrôle par application, design élégant.",
        price: 1800000,
        category: "store-motorise-intelligent",
        features: ["Motorisé", "Programmation", "Application", "Design élégant"],
      },
      {
        id: "store-2",
        name: "Store avec Détection Luminosité",
        description: "Ajustement automatique selon luminosité, économies d'énergie, contrôle vocal.",
        price: 2200000,
        category: "store-motorise-intelligent",
        features: ["Détection luminosité", "Automatique", "Économies", "Contrôle vocal"],
      },
      {
        id: "store-3",
        name: "Store Vénitien Motorisé Intelligent",
        description: "Orientation des lamelles automatique, contrôle précis, application mobile, design moderne.",
        price: 2800000,
        category: "store-motorise-intelligent",
        features: ["Orientation lamelles", "Contrôle précis", "Application mobile", "Design moderne"],
      }
    ]
  },
  {
    id: "rideau-motorise-intelligent",
    name: "Système de rideau motorisé intelligent",
    products: [
      {
        id: "rideau-1",
        name: "Rideau Motorisé Connecté Premium",
        description: "Ouverture/fermeture silencieuse, contrôle WiFi, programmation, tissus haut de gamme.",
        price: 3500000,
        category: "rideau-motorise-intelligent",
        features: ["Motorisé silencieux", "WiFi", "Programmation", "Tissus premium"],
      },
      {
        id: "rideau-2",
        name: "Rideau avec Scènes Prédéfinies",
        description: "Scènes d'éclairage intégrées, contrôle vocal, synchronisation multi-fenêtres, application.",
        price: 4200000,
        category: "rideau-motorise-intelligent",
        features: ["Scènes prédéfinies", "Contrôle vocal", "Synchronisation", "Application"],
      },
      {
        id: "rideau-3",
        name: "Rideau Double Couche Intelligent",
        description: "Double couche pour isolation, contrôle indépendant, économies d'énergie, design luxueux.",
        price: 5500000,
        category: "rideau-motorise-intelligent",
        features: ["Double couche", "Isolation", "Économies", "Design luxueux"],
      }
    ]
  },
  {
    id: "commande-universelle-intelligent",
    name: "Système de commande universelle intelligent",
    products: [
      {
        id: "commande-1",
        name: "Télécommande Universelle Premium",
        description: "Contrôle tous vos appareils, écran tactile, programmation, design élégant.",
        price: 850000,
        category: "commande-universelle-intelligent",
        features: ["Universelle", "Écran tactile", "Programmation", "Design élégant"],
      },
      {
        id: "commande-2",
        name: "Tablette de Contrôle Centralisée",
        description: "Contrôle complet de la maison, interface intuitive, scènes personnalisables, WiFi.",
        price: 2800000,
        category: "commande-universelle-intelligent",
        features: ["Contrôle complet", "Interface intuitive", "Scènes personnalisables", "WiFi"],
      },
      {
        id: "commande-3",
        name: "Application Mobile Premium",
        description: "Contrôle à distance, notifications, scènes automatiques, géolocalisation.",
        price: 0,
        category: "commande-universelle-intelligent",
        features: ["Contrôle à distance", "Notifications", "Scènes auto", "Géolocalisation"],
      }
    ]
  },
  {
    id: "multiroom-audio-intelligent",
    name: "Système Multiroom audio intelligent",
    products: [
      {
        id: "audio-1",
        name: "Enceintes Multiroom Premium",
        description: "Son haute fidélité, synchronisation multi-pièces, contrôle vocal, WiFi/Bluetooth.",
        price: 3500000,
        category: "multiroom-audio-intelligent",
        features: ["Haute fidélité", "Multiroom", "Contrôle vocal", "WiFi/Bluetooth"],
      },
      {
        id: "audio-2",
        name: "Système Audio Immersif 7.1",
        description: "Son surround 7.1, amplification haute puissance, streaming haute qualité, compatible 4K.",
        price: 6800000,
        category: "multiroom-audio-intelligent",
        features: ["Surround 7.1", "Amplification", "Streaming HD", "Compatible 4K"],
      },
      {
        id: "audio-3",
        name: "Enceintes Extérieures Résistantes",
        description: "IP65, son puissant, contrôle WiFi, design élégant, résistance aux intempéries.",
        price: 2200000,
        category: "multiroom-audio-intelligent",
        features: ["IP65", "Son puissant", "WiFi", "Résistant"],
      }
    ]
  },
  {
    id: "cinematique-intelligent",
    name: "Système cinématique intelligent",
    products: [
      {
        id: "cinema-1",
        name: "Système Cinéma Home Premium",
        description: "Projecteur 4K, son surround, écran motorisé, contrôle intelligent, expérience immersive.",
        price: 12000000,
        category: "cinematique-intelligent",
        features: ["Projecteur 4K", "Son surround", "Écran motorisé", "Expérience immersive"],
      },
      {
        id: "cinema-2",
        name: "Mur Vidéo LED Intelligent",
        description: "Écran LED haute résolution, contrôle centralisé, scènes prédéfinies, design moderne.",
        price: 15000000,
        category: "cinematique-intelligent",
        features: ["LED haute résolution", "Contrôle centralisé", "Scènes prédéfinies", "Design moderne"],
      },
      {
        id: "cinema-3",
        name: "Système Audio-Visuel Intégré",
        description: "Synchronisation audio/vidéo parfaite, contrôle vocal, application mobile, qualité professionnelle.",
        price: 8500000,
        category: "cinematique-intelligent",
        features: ["Synchronisation", "Contrôle vocal", "Application mobile", "Qualité pro"],
      }
    ]
  },
  {
    id: "couverture-piscine-intelligent",
    name: "Système de couverture de piscine intelligent",
    products: [
      {
        id: "piscine-1",
        name: "Couverture Piscine Motorisée Premium",
        description: "Ouverture/fermeture automatique, contrôle WiFi, économies d'énergie, sécurité renforcée.",
        price: 5500000,
        category: "couverture-piscine-intelligent",
        features: ["Motorisée", "WiFi", "Économies", "Sécurité"],
      },
      {
        id: "piscine-2",
        name: "Couverture avec Détection Température",
        description: "Ajustement automatique selon température, chauffage intégré, application mobile, design élégant.",
        price: 7200000,
        category: "couverture-piscine-intelligent",
        features: ["Détection température", "Chauffage intégré", "Application mobile", "Design élégant"],
      },
      {
        id: "piscine-3",
        name: "Couverture Solaire Intelligente",
        description: "Chauffage solaire intégré, économies d'énergie, contrôle intelligent, résistance aux UV.",
        price: 6800000,
        category: "couverture-piscine-intelligent",
        features: ["Chauffage solaire", "Économies", "Contrôle intelligent", "Résistance UV"],
      }
    ]
  },
  {
    id: "irrigation-intelligent",
    name: "Système d'irrigation intelligent",
    products: [
      {
        id: "irrigation-1",
        name: "Arrosage Automatique Connecté",
        description: "Détection météo, programmation intelligente, économie d'eau, multi-zones.",
        price: 3200000,
        category: "irrigation-intelligent",
        features: ["Détection météo", "Programmation", "Économie eau", "Multi-zones"],
      },
      {
        id: "irrigation-2",
        name: "Système d'Irrigation avec Capteurs",
        description: "Capteurs d'humidité, gestion centralisée, application mobile, précision optimale.",
        price: 4800000,
        category: "irrigation-intelligent",
        features: ["Capteurs humidité", "Gestion centralisée", "Application mobile", "Précision"],
      },
      {
        id: "irrigation-3",
        name: "Irrigation Goutte-à-Goutte Intelligente",
        description: "Économie d'eau maximale, programmation précise, contrôle WiFi, installation discrète.",
        price: 3800000,
        category: "irrigation-intelligent",
        features: ["Économie maximale", "Programmation précise", "WiFi", "Installation discrète"],
      }
    ]
  },
  {
    id: "controle-domicile-intelligent",
    name: "Système de contrôle du domicile intelligent",
    products: [
      {
        id: "domicile-1",
        name: "Centrale Domotique Premium",
        description: "Contrôle centralisé de tous les systèmes, interface intuitive, scènes personnalisables, WiFi.",
        price: 5500000,
        category: "controle-domicile-intelligent",
        features: ["Contrôle centralisé", "Interface intuitive", "Scènes personnalisables", "WiFi"],
      },
      {
        id: "domicile-2",
        name: "Tablette de Contrôle Mural",
        description: "Écran tactile mural, contrôle complet, design intégré, application mobile synchronisée.",
        price: 4200000,
        category: "controle-domicile-intelligent",
        features: ["Écran tactile", "Contrôle complet", "Design intégré", "Application mobile"],
      },
      {
        id: "domicile-3",
        name: "Assistant Vocal Intelligent",
        description: "Contrôle par la voix, reconnaissance vocale avancée, intégration complète, design moderne.",
        price: 2800000,
        category: "controle-domicile-intelligent",
        features: ["Contrôle vocal", "Reconnaissance avancée", "Intégration complète", "Design moderne"],
      }
    ]
  },
  {
    id: "robot-nettoyeur-intelligent",
    name: "Système de robot nettoyeur intelligent",
    products: [
      {
        id: "robot-1",
        name: "Robot Aspirateur Connecté Premium",
        description: "Nettoyage automatique, programmation, contrôle WiFi, cartographie intelligente, retour auto.",
        price: 2800000,
        category: "robot-nettoyeur-intelligent",
        features: ["Nettoyage auto", "Programmation", "WiFi", "Cartographie"],
      },
      {
        id: "robot-2",
        name: "Robot Laveur de Sol Intelligent",
        description: "Lavage et séchage automatique, contrôle vocal, application mobile, design compact.",
        price: 3500000,
        category: "robot-nettoyeur-intelligent",
        features: ["Lavage et séchage", "Contrôle vocal", "Application mobile", "Design compact"],
      },
      {
        id: "robot-3",
        name: "Robot Nettoyeur Piscine Connecté",
        description: "Nettoyage automatique piscine, programmation, contrôle WiFi, autonome, résistant.",
        price: 3800000,
        category: "robot-nettoyeur-intelligent",
        features: ["Nettoyage auto", "Programmation", "WiFi", "Autonome"],
      }
    ]
  }
]

export const exchangeRates = {
  FCFA: 1,
  EUR: 0.0015,
  USD: 0.0017,
  GBP: 0.0013,
  MAD: 0.017,
  XOF: 1
}

export type Currency = keyof typeof exchangeRates
