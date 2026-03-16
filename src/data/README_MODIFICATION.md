# Guide de Modification des Produits

Ce fichier explique comment modifier facilement les images, noms, descriptions et liens des produits dans la page de sécurité.

## 📁 Fichier à modifier

Tous les produits sont définis dans : `src/data/securityProducts.ts`

## 🖼️ Comment ajouter/modifier une image

1. Placez votre image dans le dossier `public/images/`
2. Dans `securityProducts.ts`, ajoutez la propriété `image` :

```typescript
{
  id: "mon-produit-1",
  name: "Mon Produit",
  description: "Description du produit",
  price: 1000000,
  category: "ma-categorie",
  image: "/images/mon-image.jpg", // ← Ajoutez cette ligne
}
```

**Note** : Si l'image n'existe pas, un placeholder sera affiché automatiquement.

## ✏️ Comment modifier le nom d'un produit

Modifiez simplement la propriété `name` :

```typescript
{
  name: "Nouveau Nom du Produit", // ← Modifiez ici
}
```

## 📝 Comment modifier la description

Modifiez la propriété `description` :

```typescript
{
  description: "Nouvelle description du produit", // ← Modifiez ici
}
```

## 🔗 Comment ajouter/modifier le lien "Plus d'infos"

Ajoutez la propriété `moreInfoLink` :

```typescript
{
  moreInfoLink: "https://mon-site.com/produit", // ← Lien externe
  // ou
  moreInfoLink: "#", // ← Lien interne (ne fait rien pour l'instant)
}
```

## ℹ️ Comment ajouter des informations supplémentaires

Ajoutez la propriété `additionalInfo` (comme "Distance recommandée : 390 à 430cm") :

```typescript
{
  additionalInfo: "Distance recommandée : 390 à 430cm", // ← Ajoutez cette ligne
}
```
j'essaye de telecharger les images sur canva mais j'arrive pas 

## 💰 Comment ajouter un coût supplémentaire

Ajoutez la propriété `additionalCost` (affichera "+200 000 FCFA") :

```typescript
{
  additionalCost: 200000, // ← Affichera "+200 000 FCFA"
}
```

## 📦 Exemple complet

```typescript
{
  id: "exemple-produit",
  name: "Mon Produit Premium",
  description: "Description détaillée du produit avec toutes ses caractéristiques.",
  price: 5000000,
  category: "ma-categorie",
  features: ["Fonctionnalité 1", "Fonctionnalité 2", "Fonctionnalité 3"],
  image: "/images/mon-produit.jpg",              // Image du produit
  moreInfoLink: "https://exemple.com/produit",  // Lien "Plus d'infos"
  additionalInfo: "Distance recommandée : 390 à 430cm", // Info supplémentaire
  additionalCost: 200000,                        // Coût supplémentaire
}
```

## 🎯 Structure des catégories

Les produits sont organisés par catégories dans le tableau `securityCategories`. Chaque catégorie contient un tableau de `products`.

Pour ajouter un nouveau produit à une catégorie existante, ajoutez simplement un nouvel objet dans le tableau `products` de la catégorie.

## ✅ Propriétés disponibles

- `id` : Identifiant unique (requis)
- `name` : Nom du produit (requis)
- `description` : Description du produit (requis)
- `price` : Prix en FCFA (requis)
- `category` : Catégorie du produit (requis)
- `features` : Tableau de fonctionnalités (optionnel)
- `image` : Chemin vers l'image (optionnel)
- `moreInfoLink` : Lien "Plus d'infos" (optionnel)
- `additionalInfo` : Texte supplémentaire (optionnel)
- `additionalCost` : Coût supplémentaire en FCFA (optionnel)

## 🚀 Après modification

Après avoir modifié `securityProducts.ts`, le site se mettra à jour automatiquement (si `npm run dev` est en cours) ou relancez `npm run dev`.
j'essaye de telecherger les images mais rien ne sort je saiqs pas comme*n m'y prendre  pour integrer les images 