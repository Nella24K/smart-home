// Configuration EmailJS
// Pour configurer EmailJS :
// 1. Créez un compte sur https://www.emailjs.com/
// 2. Créez un service email (Gmail, Outlook, etc.)
// 3. Créez un template email
// 4. Récupérez vos clés et remplacez les valeurs ci-dessous

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY",
}

// Initialisation EmailJS (à appeler une fois au démarrage de l'app)
export const initEmailJS = () => {
  if (emailjsConfig.publicKey && emailjsConfig.publicKey !== "YOUR_PUBLIC_KEY") {
    // EmailJS sera initialisé automatiquement via le script dans index.html
    // ou via emailjs.init() si nécessaire
    return true
  }
  return false
}
