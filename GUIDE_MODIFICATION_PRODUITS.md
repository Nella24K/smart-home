# 📝 GUIDE - Modifier les Produits et Images

## 📁 OÙ METTRE LES IMAGES

Toutes les images doivent être dans le dossier : **`public/images/`**

### Structure recommandée :
```
public/images/
  ├── hero-1.jpg.jpg (déjà là)
  ├── hero-2-securite.jpg.jpg (déjà là)
  ├── hero-3-innovation.jpg.jpg (déjà là)
  │
  ├── securite/
  │   ├── serrure-bluetooth.jpg
  │   ├── serrure-biometrique.jpg
  │   ├── serrure-wifi-camera.jpg
  │   ├── camera-4k.jpg
  │   ├── camera-ptz.jpg
  │   ├── camera-dome.jpg
  │   ├── detecteur-gaz.jpg
  │   ├── detecteur-inondation.jpg
  │   ├── detecteur-mouvement.jpg
  │   ├── detecteur-incendie.jpg
  │   ├── portail-coulissant.jpg
  │   ├── portail-battant-industriel.jpg
  │   ├── portail-battant-materiel.jpg
  │   ├── portail-pliant.jpg
  │   └── visiophone.jpg
  │
  └── confort/
      ├── climatisation-1.jpg
      ├── climatisation-2.jpg
      ├── eclairage-led.jpg
      ├── chauffage-intelligent.jpg
      └── ...
```

**OU** tu peux mettre toutes les images directement dans `public/images/` :
```
public/images/
  ├── serrure-bluetooth.jpg
  ├── camera-4k.jpg
  ├── climatisation-1.jpg
  └── ...
```

---

## ✏️ COMMENT MODIFIER LES PRODUITS

### Fichiers à modifier :

1. **`src/data/securityProducts.ts`** → Produits de sécurité
2. **`src/data/comfortProducts.ts`** → Produits de confort

---

## 📋 EXEMPLE : Modifier un produit

### Avant (exemple actuel) :
```typescript
{
  id: "smart-lock-1",
  name: "Serrure Connectée Bluetooth",
  description: "Ouverture via smartphone, empreinte digitale et code PIN. Résistant aux intempéries.",
  price: 2500000,
  category: "serrure-intelligente",
  features: ["Bluetooth 5.0", "Empreinte digitale", "Code PIN", "Application mobile"],
  // image: "/images/serrure-bluetooth.jpg",  ← Décommenter et mettre le bon chemin
}
```

### Après (avec vraies données) :
```typescript
{
  id: "smart-lock-1",
  name: "Serrure Intelligente YALE YDM4109",  // ← Vrai nom du produit
  description: "Serrure connectée avec ouverture via smartphone, empreinte digitale et code PIN. Résistant aux intempéries IP65. Batterie longue durée 12 mois.",  // ← Vraie description
  price: 2500000,
  category: "serrure-intelligente",
  features: ["Bluetooth 5.0", "Empreinte digitale", "Code PIN", "Application mobile", "IP65"],
  image: "/images/securite/serrure-yale-ydm4109.jpg",  // ← Chemin vers l'image
  moreInfoLink: "https://example.com/serrure-yale",  // ← Lien vers fiche produit (optionnel)
  additionalInfo: "Dimensions : 85 x 65 x 25 mm",  // ← Info supplémentaire (optionnel)
}
```

---

## 🎯 ÉTAPES POUR CHAQUE PRODUIT

### 1. Ajouter l'image
1. Mets ton image dans `public/images/` (ou `public/images/securite/` ou `public/images/confort/`)
2. Nomme l'image de façon claire (ex: `serrure-yale-ydm4109.jpg`)

### 2. Modifier le fichier de données

**Pour les produits de sécurité** → Ouvre `src/data/securityProducts.ts`

**Pour les produits de confort** → Ouvre `src/data/comfortProducts.ts`

### 3. Trouve le produit à modifier

Cherche le produit par son `id` ou son `name` actuel.

### 4. Modifie les champs :

- **`name`** : Mets le vrai nom du produit
- **`description`** : Mets la vraie description détaillée
- **`price`** : Mets le vrai prix en FCFA
- **`features`** : Liste des vraies caractéristiques
- **`image`** : Décommente et mets le chemin (ex: `"/images/serrure-yale.jpg"`)
- **`moreInfoLink`** : (Optionnel) Lien vers fiche produit
- **`additionalInfo`** : (Optionnel) Info supplémentaire (dimensions, poids, etc.)

---

## 📝 EXEMPLE COMPLET : Serrure Intelligente

### 1. Image
- Fichier : `public/images/securite/serrure-yale-ydm4109.jpg`

### 2. Code dans `src/data/securityProducts.ts` :
```typescript
{
  id: "smart-lock-1",
  name: "Serrure Intelligente YALE YDM4109",
  description: "Serrure connectée premium avec ouverture via smartphone (Bluetooth 5.0), reconnaissance d'empreinte digitale avancée et code PIN. Résistant aux intempéries IP65. Batterie longue durée 12 mois. Compatible avec les principales applications domotiques.",
  price: 2500000,
  category: "serrure-intelligente",
  features: [
    "Bluetooth 5.0",
    "Empreinte digitale",
    "Code PIN 4-8 chiffres",
    "Application mobile YALE",
    "IP65 résistant intempéries",
    "Batterie 12 mois",
    "Historique d'accès"
  ],
  image: "/images/securite/serrure-yale-ydm4109.jpg",
  moreInfoLink: "https://www.yale.fr/serrure-ydm4109",
  additionalInfo: "Dimensions : 85 x 65 x 25 mm | Poids : 450g"
}
```

---

## 🎨 CONSEILS

### Pour les images :
- **Format recommandé** : JPG ou PNG
- **Taille recommandée** : 800x600px ou 1200x900px
- **Poids** : Optimise les images (max 500KB par image)
- **Nommage** : Utilise des noms clairs (ex: `serrure-yale-ydm4109.jpg`)

### Pour les noms :
- Sois précis : "Serrure Intelligente YALE YDM4109" plutôt que "Serrure Bluetooth"
- Inclus la marque si importante
- Inclus la référence du modèle si disponible

### Pour les descriptions :
- Sois détaillé mais concis
- Mentionne les caractéristiques principales
- Inclus les informations techniques importantes

### Pour les prix :
- Toujours en **FCFA**
- Vérifie que les prix sont à jour

---

## ✅ CHECKLIST

Pour chaque produit, vérifie que tu as :
- [ ] Ajouté l'image dans `public/images/`
- [ ] Mis le vrai nom du produit
- [ ] Mis la vraie description
- [ ] Mis le vrai prix en FCFA
- [ ] Mis les vraies caractéristiques dans `features`
- [ ] Ajouté le chemin de l'image (`image: "/images/..."`)
- [ ] (Optionnel) Ajouté un lien "Plus d'infos"
- [ ] (Optionnel) Ajouté des infos supplémentaires

---

## 🚀 APRÈS MODIFICATION

1. Sauvegarde les fichiers
2. Le site se met à jour automatiquement (si `npm run dev` tourne)
3. Vérifie que les images s'affichent correctement
4. Vérifie que les noms et descriptions sont corrects

---

## ❓ BESOIN D'AIDE ?

Si tu as besoin d'aide pour modifier un produit spécifique, dis-moi lequel et je t'aide à le faire ! 😊
