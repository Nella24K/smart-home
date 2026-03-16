export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  icon?: string
  image?: string // Chemin vers l'image du produit (ex: "/images/serrure-1.jpg")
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
  "serrure intelligente": "serrure-intelligente",
  "caméra de surveillance": "camera-surveillance",
  "système de détection de gaz": "detection-gaz",
  "système de détection d'inondation": "detection-inondation",
  "système de détection de mouvement": "detection-mouvement",
  "système de détection d'incendie": "detection-incendie",
  "portails motorisés": "portail-motorise",
  "clôture électrique connectée": "cloture-electrique",
  "visiophone connecté": "visiophone"
}

export const securityCategories: Category[] = [
  {
    id: "serrure-intelligente",
    name: "Serrure Intelligente",
    products: [
      {
        id: "smart-lock-1",
        name: "Serrure Connectée Bluetooth",
        description: "Ouverture via smartphone, empreinte digitale et code PIN. Résistant aux intempéries.",
        price: 2500000,
        category: "serrure-intelligente",
        features: ["Bluetooth 5.0", "Empreinte digitale", "Code PIN", "Application mobile"],
        // Exemple : Pour ajouter une image, décommentez la ligne suivante et mettez votre image dans /public/images/
        // image: "/images/serrure-bluetooth.jpg",
        // Exemple : Pour ajouter un lien "Plus d'infos", décommentez la ligne suivante
        // moreInfoLink: "#",
        // Exemple : Pour ajouter des informations supplémentaires (comme dans l'image de référence)
        // additionalInfo: "Distance recommandée : 390 à 430cm",
        // Exemple : Pour ajouter un coût supplémentaire
        // additionalCost: 200000, // Affichera "+200 000 FCFA"
      },
      {
        id: "smart-lock-2",
        name: "Serrure Biométrique Premium",
        description: "Reconnaissance d'empreinte avancée avec historique d'accès et notifications.",
        price: 3500000,
        category: "serrure-intelligente",
        features: ["Biométrie avancée", "Historique d'accès", "Notifications push", "Batterie longue durée"]
      },
      {
        id: "smart-lock-3",
        name: "Serrure WiFi avec Caméra",
        description: "Serrure connectée avec caméra intégrée et vision nocturne.",
        price: 4500000,
        category: "serrure-intelligente",
        features: ["WiFi intégré", "Caméra 1080p", "Vision nocturne", "Détection de mouvement"]
      }
    ]
  },
  {
    id: "camera-surveillance",
    name: "Caméra de Surveillance",
    products: [
      {
        id: "camera-1",
        name: "Caméra IP 4K Ultra HD",
        description: "Vision nocturne 30m, détection de mouvement, enregistrement cloud.",
        price: 1800000,
        category: "camera-surveillance",
        features: ["4K Ultra HD", "Vision nocturne 30m", "Détection mouvement", "Cloud storage"]
      },
      {
        id: "camera-2",
        name: "Caméra PTZ Motorisée",
        description: "Rotation 360°, zoom 10x, suivi automatique, audio bidirectionnel.",
        price: 3200000,
        category: "camera-surveillance",
        features: ["PTZ 360°", "Zoom 10x", "Suivi automatique", "Audio bidirectionnel"]
      },
      {
        id: "camera-3",
        name: "Caméra Dôme Extérieure",
        description: "Résistante IP66, détection intelligente, alertes en temps réel.",
        price: 2100000,
        category: "camera-surveillance",
        features: ["IP66", "Détection intelligente", "Alertes temps réel", "Résistance intempéries"]
      }
    ]
  },
  {
    id: "detection-gaz",
    name: "Système de Détection de Gaz",
    products: [
      {
        id: "gaz-1",
        name: "Détecteur Gaz Multi-Gaz",
        description: "Détection CO, méthane, propane avec alarme sonore et notification mobile.",
        price: 850000,
        category: "detection-gaz",
        features: ["Multi-gaz", "Alarme sonore", "Notification mobile", "Autonomie 5 ans"]
      },
      {
        id: "gaz-2",
        name: "Détecteur Gaz Connecté WiFi",
        description: "Détection avancée avec coupure automatique et historique des alertes.",
        price: 1200000,
        category: "detection-gaz",
        features: ["WiFi connecté", "Coupure automatique", "Historique alertes", "Application mobile"]
      }
    ]
  },
  {
    id: "detection-inondation",
    name: "Système de Détection d'Inondation",
    products: [
      {
        id: "inondation-1",
        name: "Capteur Inondation WiFi",
        description: "Détection d'eau avec alarme immédiate et notification push.",
        price: 650000,
        category: "detection-inondation",
        features: ["Détection précise", "Alarme immédiate", "Notification push", "Batterie longue durée"]
      },
      {
        id: "inondation-2",
        name: "Système Anti-Inondation Complet",
        description: "Capteurs multiples avec vanne automatique et monitoring centralisé.",
        price: 2800000,
        category: "detection-inondation",
        features: ["Multi-capteurs", "Vanne automatique", "Monitoring centralisé", "Application dédiée"]
      }
    ]
  },
  {
    id: "detection-mouvement",
    name: "Système de Détection de Mouvement",
    products: [
      {
        id: "mouvement-1",
        name: "Détecteur PIR Double Technologie",
        description: "Détection infrarouge et micro-ondes, portée 12m, angle 110°.",
        price: 450000,
        category: "detection-mouvement",
        features: ["Double technologie", "Portée 12m", "Angle 110°", "Anti-faux positifs"]
      },
      {
        id: "mouvement-2",
        name: "Détecteur Mouvement Extérieur",
        description: "Résistant aux intempéries, vision nocturne, portée 20m.",
        price: 750000,
        category: "detection-mouvement",
        features: ["Extérieur IP65", "Vision nocturne", "Portée 20m", "Détection intelligente"]
      },
      {
        id: "mouvement-3",
        name: "Barrière Infrarouge Périmétrique",
        description: "Protection périmétrique invisible, portée 100m, alarme instantanée.",
        price: 1800000,
        category: "detection-mouvement",
        features: ["Périmétrique", "Portée 100m", "Invisible", "Alarme instantanée"]
      }
    ]
  },
  {
    id: "detection-incendie",
    name: "Système de Détection d'Incendie",
    products: [
      {
        id: "incendie-1",
        name: "Détecteur Fumée Connecté",
        description: "Détection optique avancée, notification push, batterie 10 ans.",
        price: 550000,
        category: "detection-incendie",
        features: ["Détection optique", "Notification push", "Batterie 10 ans", "Test automatique"]
      },
      {
        id: "incendie-2",
        name: "Système Incendie Professionnel",
        description: "Détecteurs multiples, centrale d'alarme, sirènes, liaison pompiers.",
        price: 4500000,
        category: "detection-incendie",
        features: ["Multi-détecteurs", "Centrale alarme", "Sirènes", "Liaison pompiers"]
      }
    ]
  },
  {
    id: "portail-motorise",
    name: "Portails Motorisés",
    products: [
      {
        id: "portail-coulissant",
        name: "Portail Coulissant Automatique",
        description: "Motorisation silencieuse, télécommande, détection d'obstacle, éclairage LED.",
        price: 3500000,
        category: "portail-motorise",
        features: ["Motorisation silencieuse", "Télécommande", "Détection obstacle", "Éclairage LED"],
        image: "/images/portail-coulissant.jpg"
      },
      {
        id: "portail-battant-industriel",
        name: "Portail Battant Industriel",
        description: "Robuste pour usage intensif, motorisation puissante, sécurité renforcée.",
        price: 4200000,
        category: "portail-motorise",
        features: ["Usage intensif", "Motorisation puissante", "Sécurité renforcée", "Résistance élevée"],
        image: "/images/portail-battant-industriel.jpg"
      },
      {
        id: "portail-battant-materiel",
        name: "Portail Battant Matériel Premium",
        description: "Design haut de gamme, finitions premium, motorisation discrète.",
        price: 4800000,
        category: "portail-motorise",
        features: ["Design premium", "Finitions luxe", "Motorisation discrète", "Éclairage intégré"],
        image: "/images/portail-battant-materiel.jpg"
      },
      {
        id: "portail-pliant",
        name: "Portail Pliant Automatique",
        description: "Idéal pour espaces restreints, ouverture en accordéon, design moderne.",
        price: 3800000,
        category: "portail-motorise",
        features: ["Espace restreint", "Ouverture accordéon", "Design moderne", "Installation facile"],
        image: "/images/portail-pliant.jpg"
      }
    ]
  },
  {
    id: "cloture-electrique",
    name: "Clôture Électrique Connectée",
    products: [
      {
        id: "cloture-100-200",
        name: "Clôture 100-200 m²",
        description: "Système complet pour surface 100 à 200 m² avec contrôleur intelligent.",
        price: 2500000,
        category: "cloture-electrique",
        features: ["Surface 100-200m²", "Contrôleur intelligent", "Détection intrusion", "Application mobile"]
      },
      {
        id: "cloture-200-300",
        name: "Clôture 200-300 m²",
        description: "Système complet pour surface 200 à 300 m² avec renforcement sécurité.",
        price: 3800000,
        category: "cloture-electrique",
        features: ["Surface 200-300m²", "Renforcement sécurité", "Multi-zones", "Monitoring avancé"]
      },
      {
        id: "cloture-300-400",
        name: "Clôture 300-400 m²",
        description: "Système professionnel pour grandes surfaces avec gestion centralisée.",
        price: 5200000,
        category: "cloture-electrique",
        features: ["Surface 300-400m²", "Gestion centralisée", "Multi-capteurs", "Système professionnel"]
      },
      {
        id: "cloture-400-plus",
        name: "Clôture 400+ m²",
        description: "Solution sur mesure pour très grandes surfaces avec personnalisation complète.",
        price: 7000000,
        category: "cloture-electrique",
        features: ["Surface 400+m²", "Sur mesure", "Personnalisation", "Support dédié"]
      }
    ]
  },
  {
    id: "visiophone",
    name: "Visiophone Connecté",
    products: [
      {
        id: "visiophone-domicile-semi",
        name: "Visiophone Domicile Semi-Auto",
        description: "Écran 7 pouces, vision nocturne, ouverture manuelle depuis l'intérieur.",
        price: 2800000,
        category: "visiophone",
        features: ["Écran 7 pouces", "Vision nocturne", "Ouverture manuelle", "Audio HD"]
      },
      {
        id: "visiophone-domicile-auto",
        name: "Visiophone Domicile Automatique",
        description: "Écran 10 pouces, ouverture automatique, reconnaissance faciale optionnelle.",
        price: 4200000,
        category: "visiophone",
        features: ["Écran 10 pouces", "Ouverture automatique", "Reconnaissance faciale", "Application mobile"]
      },
      {
        id: "visiophone-appartement-semi",
        name: "Visiophone Appartement Semi-Auto",
        description: "Système multi-logements, gestion centralisée, écran tactile.",
        price: 3500000,
        category: "visiophone",
        features: ["Multi-logements", "Gestion centralisée", "Écran tactile", "Interphone intégré"]
      },
      {
        id: "visiophone-appartement-auto",
        name: "Visiophone Appartement Automatique",
        description: "Système premium avec badge RFID, gestionnaire d'accès, monitoring.",
        price: 5500000,
        category: "visiophone",
        features: ["Badge RFID", "Gestionnaire accès", "Monitoring", "Système premium"]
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
