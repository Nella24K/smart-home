/**
 * Utilitaire pour vérifier la configuration EmailJS
 * Affiche un message dans la console indiquant si EmailJS est configuré
 */
export function checkEmailJSConfig() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID"
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID"
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"

  const isConfigured = 
    serviceId !== "YOUR_SERVICE_ID" && 
    templateId !== "YOUR_TEMPLATE_ID" && 
    publicKey !== "YOUR_PUBLIC_KEY"

  if (isConfigured) {
    console.log("✅ EmailJS est configuré correctement !")
    console.log("📧 Service ID:", serviceId.substring(0, 10) + "...")
    console.log("📝 Template ID:", templateId.substring(0, 10) + "...")
    console.log("🔑 Public Key:", publicKey.substring(0, 10) + "...")
    return true
  } else {
    console.warn("⚠️ EmailJS n'est PAS encore configuré")
    console.log("📋 Pour configurer EmailJS :")
    console.log("1. Créez un compte sur https://www.emailjs.com/")
    console.log("2. Créez un Service Email et notez le Service ID")
    console.log("3. Créez un Template Email et notez le Template ID")
    console.log("4. Récupérez votre Public Key dans Account > General")
    console.log("5. Mettez à jour le fichier .env avec vos clés")
    console.log("6. Redémarrez le serveur (npm run dev)")
    console.log("")
    console.log("📖 Consultez README_EMAILJS.md pour les instructions détaillées")
    return false
  }
}
