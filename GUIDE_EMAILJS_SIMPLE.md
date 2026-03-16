# 📧 GUIDE SIMPLE - Configuration EmailJS

## ✅ CE QUI FONCTIONNE DÉJÀ
Ton site fonctionne ! Même sans EmailJS configuré, quand quelqu'un remplit le formulaire :
- Les données sont affichées dans la console du navigateur (F12)
- Le message de succès s'affiche
- Tout fonctionne normalement

**Tu peux continuer à travailler sur le site sans EmailJS !**

---

## 🎯 POUR ACTIVER L'ENVOI D'EMAILS (3 ÉTAPES SIMPLES)

### ÉTAPE 1 : Récupérer le SERVICE ID

1. Va sur https://dashboard.emailjs.com
2. Dans le menu de gauche, clique sur **"Services de messagerie"**
3. Tu verras ton service (ex: Gmail)
4. Clique dessus
5. **Copie le SERVICE ID** (ex: `service_y1s6utw`)

---

### ÉTAPE 2 : Créer le TEMPLATE (Modèle d'email)

1. Dans le menu de gauche, clique sur **"Modèles d'e-mails"**
2. Clique sur **"Ajouter un nouveau modèle"** (bouton bleu)
3. Donne un nom : **"Devis personnalisé"**

#### Dans l'onglet "Contenu" :

**Objet (Subject)** :
```
Votre devis personnalisé - Ma Maison Connectée
```

**Contenu (Content)** :
Clique sur "Modifier le contenu" et colle ce texte :

```
Bonjour {{civility}} {{first_name}} {{last_name}},

Merci pour votre demande de devis.

RÉCAPITULATIF DE VOS OPTIONS :

{{products_list}}

TOTAL : {{total_fcfa}} FCFA ({{total_currency}} {{currency}})

VOS INFORMATIONS :
- Email : {{to_email}}
- Téléphone : {{phone}}
- Adresse : {{address}}
- Type de bien : {{property_type}}
- Surface : {{surface}} m²

Message : {{message}}

{{#accept_contact}}
✓ Vous avez accepté d'être contacté pour un rendez-vous.
{{/accept_contact}}

Un expert vous contactera sous 24h.

Cordialement,
L'équipe Ma Maison Connectée
```

#### Dans la section à droite "Envoyer par email" :

- **"Envoyer par email"** : mets `{{to_email}}`
- **"Réponse à"** : mets ton email (ex: `ornellakouadio054@gmail.com`)

4. Clique sur **"Sauvegarder"** (bouton bleu en haut)

5. **IMPORTANT** : Après avoir sauvegardé, regarde en haut de la page, tu verras quelque chose comme :
   ```
   Template ID: template_abc123
   ```
   **Copie ce TEMPLATE ID !**

---

### ÉTAPE 3 : Récupérer la PUBLIC KEY

1. Dans le menu de gauche, clique sur **"Compte"**
2. Va dans l'onglet **"General"**
3. Cherche **"Public Key"**
4. **Copie la PUBLIC KEY** (ex: `abc123xyz`)

---

## 📝 METTRE À JOUR LE FICHIER .env

Une fois que tu as les 3 valeurs :

1. Ouvre le fichier `.env` à la racine du projet
2. Remplace les valeurs :

```env
VITE_EMAILJS_SERVICE_ID=service_y1s6utw
VITE_EMAILJS_TEMPLATE_ID=template_abc123
VITE_EMAILJS_PUBLIC_KEY=abc123xyz
```

**Remplace par TES vraies valeurs !**

3. Sauvegarde le fichier
4. Redémarre le serveur : `npm run dev`

---

## ✅ VÉRIFICATION

Ouvre la console du navigateur (F12) et tu devrais voir :
```
✅ EmailJS est configuré correctement !
```

Si tu vois ça, c'est bon ! 🎉

---

## ❓ BESOIN D'AIDE ?

Si tu bloques à une étape, dis-moi à quelle étape tu es et je t'aide !
