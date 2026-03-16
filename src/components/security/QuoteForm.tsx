import { useState } from "react"
import type { FormEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import emailjs from "@emailjs/browser"
import type { Product, Currency } from "@/data/securityProducts"
import { exchangeRates as defaultExchangeRates } from "@/data/securityProducts"

interface ProductWithQuantity {
  product: Product
  quantity: number
}

interface QuoteFormProps {
  isOpen: boolean
  onClose: () => void
  selectedProducts: ProductWithQuantity[]
  totalPrice: number
  currency: Currency
  onReset: () => void
  exchangeRates?: typeof defaultExchangeRates // Optionnel, utilise les rates par défaut si non fourni
}

export function QuoteForm({ isOpen, onClose, selectedProducts, totalPrice, currency, onReset, exchangeRates = defaultExchangeRates }: QuoteFormProps) {
  const [formData, setFormData] = useState({
    civility: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    postalCode: "",
    country: "",
    propertyType: "",
    surface: "",
    message: ""
  })
  const [acceptContact, setAcceptContact] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.civility) newErrors.civility = "Champ requis"
    if (!formData.firstName.trim()) newErrors.firstName = "Champ requis"
    if (!formData.lastName.trim()) newErrors.lastName = "Champ requis"
    if (!formData.email.trim()) {
      newErrors.email = "Champ requis"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email invalide"
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Champ requis"
    } else if (!/^[\d\s\+\-\(\)]+$/.test(formData.phone)) {
      newErrors.phone = "Téléphone invalide"
    }
    if (!formData.street.trim()) newErrors.street = "Champ requis"
    if (!formData.city.trim()) newErrors.city = "Champ requis"
    if (!formData.postalCode.trim()) newErrors.postalCode = "Champ requis"
    if (!formData.country.trim()) newErrors.country = "Champ requis"
    if (!formData.propertyType) newErrors.propertyType = "Champ requis"
    if (!formData.surface.trim()) newErrors.surface = "Champ requis"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Configuration EmailJS depuis les variables d'environnement
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID"
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID"
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"

    try {

      // Vérifier si EmailJS est configuré
      if (serviceId === "YOUR_SERVICE_ID" || templateId === "YOUR_TEMPLATE_ID" || publicKey === "YOUR_PUBLIC_KEY") {
        console.warn("⚠️ EmailJS non configuré. Le devis sera affiché dans la console.")
        // Mode développement : afficher les données dans la console
        console.log("📧 Devis à envoyer:", {
          client: `${formData.civility} ${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          produits: selectedProducts,
          total: totalPrice,
          devise: currency
        })
        
        // Simuler un envoi réussi pour le développement
        setSubmitStatus("success")
        setTimeout(() => {
          onClose()
          onReset()
          setFormData({
            civility: "",
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            street: "",
            city: "",
            postalCode: "",
            country: "",
            propertyType: "",
            surface: "",
            message: ""
          })
          setAcceptContact(false)
          setSubmitStatus("idle")
        }, 3000)
        setIsSubmitting(false)
        return
      }

      // Initialiser EmailJS avec la clé publique
      emailjs.init(publicKey)

      const convertedPrice = totalPrice * exchangeRates[currency]

      // Préparer le récapitulatif des produits pour l'email
      const productsList = selectedProducts.map((item, index) => 
        `${index + 1}. ${item.product.name}${item.quantity > 1 ? ` (x${item.quantity})` : ''}\n   Prix unitaire: ${item.product.price.toLocaleString()} FCFA\n   Prix total: ${(item.product.price * item.quantity).toLocaleString()} FCFA\n   Catégorie: ${item.product.category}`
      ).join("\n\n")

      const templateParams = {
        to_email: formData.email,
        to_name: `${formData.civility} ${formData.firstName} ${formData.lastName}`,
        civility: formData.civility,
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        address: `${formData.street}, ${formData.city} ${formData.postalCode}, ${formData.country}`,
        property_type: formData.propertyType,
        surface: formData.surface,
        message: formData.message || "Aucun message spécifique",
        products_list: productsList,
        products_count: selectedProducts.length.toString(),
        total_fcfa: totalPrice.toLocaleString(),
        total_currency: convertedPrice.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        currency: currency,
        accept_contact: acceptContact ? "Oui" : "Non",
        date: new Date().toLocaleDateString("fr-FR", { 
          year: "numeric", 
          month: "long", 
          day: "numeric" 
        })
      }

      await emailjs.send(serviceId, templateId, templateParams)
      
      setSubmitStatus("success")
      setTimeout(() => {
        onClose()
        onReset()
        setFormData({
          civility: "",
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          street: "",
          city: "",
          postalCode: "",
          country: "",
          propertyType: "",
          surface: "",
          message: ""
        })
        setAcceptContact(false)
        setSubmitStatus("idle")
      }, 3000)
    } catch (error: any) {
      console.error("❌ Erreur envoi email:", error)
      
      // Messages d'erreur plus clairs
      let errorMessage = "Erreur lors de l'envoi. "
      if (error?.text) {
        errorMessage += error.text
      } else if (error?.message) {
        errorMessage += error.message
      } else {
        errorMessage += "Veuillez vérifier votre configuration EmailJS."
      }
      
      setSubmitStatus("error")
      // Afficher l'erreur dans la console pour debug
      console.error("Détails de l'erreur:", {
        serviceId,
        templateId,
        error: error?.text || error?.message || error
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white border-2 border-gold/50 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-light text-gold-700">Demande de Devis</h2>
              <button
                onClick={onClose}
                className="text-gray-700 hover:text-gray-900 transition-colors"
                aria-label="Fermer"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Récapitulatif */}
            <div className="bg-gold/10 border border-gold/30 rounded-lg p-4 mb-6">
              <h3 className="text-gold-700 mb-3 font-light">Options sélectionnées</h3>
              <div className="space-y-2 mb-4">
                {selectedProducts.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-gray-900 text-sm">
                    <div>
                      <span>{item.product.name}</span>
                      {item.quantity > 1 && (
                        <span className="text-gold-600 ml-2">x{item.quantity}</span>
                      )}
                    </div>
                    <span className="text-gold-700">
                      {item.quantity > 1 ? (
                        <>
                          {item.product.price.toLocaleString()} × {item.quantity} = {(item.product.price * item.quantity).toLocaleString()} FCFA
                        </>
                      ) : (
                        `${item.product.price.toLocaleString()} FCFA`
                      )}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gold/20 pt-3 flex justify-between">
                <span className="text-gray-900 font-light">Total :</span>
                <span className="text-gold-700 text-xl font-light">
                  {totalPrice.toLocaleString()} FCFA ({currency}: {(totalPrice * exchangeRates[currency]).toLocaleString()})
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-900 text-sm mb-2 font-light">Civilité *</label>
                  <select
                    value={formData.civility}
                    onChange={(e) => setFormData({ ...formData, civility: e.target.value })}
                    className={`w-full bg-white border ${errors.civility ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  >
                    <option value="">Sélectionner</option>
                    <option value="M.">M.</option>
                    <option value="Mme">Mme</option>
                    <option value="Entreprise">Entreprise</option>
                  </select>
                  {errors.civility && <p className="text-red-400 text-xs mt-1">{errors.civility}</p>}
                </div>

                <div>
                  <label className="block text-gray-900 text-sm mb-2 font-light">Nom *</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className={`w-full bg-white border ${errors.lastName ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 text-sm mb-2 font-light">Prénom *</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className={`w-full bg-white border ${errors.firstName ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 text-sm mb-2 font-light">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full bg-white border ${errors.email ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 text-sm mb-2 font-light">Téléphone *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full bg-white border ${errors.phone ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 text-sm mb-2 font-light">Type de bien *</label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className={`w-full bg-white border ${errors.propertyType ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  >
                    <option value="">Sélectionner</option>
                    <option value="Résidence">Résidence</option>
                    <option value="Villa">Villa</option>
                    <option value="Entreprise">Entreprise</option>
                    <option value="Hôtel">Hôtel</option>
                  </select>
                  {errors.propertyType && <p className="text-red-400 text-xs mt-1">{errors.propertyType}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 text-sm mb-2 font-light">Surface à sécuriser (m²) *</label>
                  <input
                    type="number"
                    value={formData.surface}
                    onChange={(e) => setFormData({ ...formData, surface: e.target.value })}
                    className={`w-full bg-white border ${errors.surface ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.surface && <p className="text-red-400 text-xs mt-1">{errors.surface}</p>}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 text-sm mb-2 font-light">Rue *</label>
                <input
                  type="text"
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  className={`w-full bg-white border ${errors.street ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                />
                {errors.street && <p className="text-red-400 text-xs mt-1">{errors.street}</p>}
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 text-sm mb-2 font-light">Ville *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className={`w-full bg-white border ${errors.city ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 text-sm mb-2 font-light">Code postal *</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className={`w-full bg-white border ${errors.postalCode ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.postalCode && <p className="text-red-400 text-xs mt-1">{errors.postalCode}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 text-sm mb-2 font-light">Pays *</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className={`w-full bg-white border ${errors.country ? "border-red-500" : "border-gold/30"} rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors`}
                  />
                  {errors.country && <p className="text-red-400 text-xs mt-1">{errors.country}</p>}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 text-sm mb-2 font-light">Message / Besoins spécifiques</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full bg-white border border-gold/30 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="acceptContact"
                  checked={acceptContact}
                  onChange={(e) => setAcceptContact(e.target.checked)}
                  className="w-4 h-4 accent-gold"
                />
                <label htmlFor="acceptContact" className="text-gray-900 text-sm font-light">
                  J'accepte d'être contacté pour un rendez-vous *
                </label>
              </div>

              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-500/20 border border-green-500 rounded-lg p-4 flex items-center space-x-3"
                >
                  <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <p className="text-green-400 font-light">
                    Votre devis a été envoyé à {formData.email}. Un expert vous contactera sous 24h.
                  </p>
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-500/20 border border-red-500 rounded-lg p-4"
                >
                  <p className="text-red-400 font-light mb-2">Erreur lors de l'envoi.</p>
                  <p className="text-red-400/80 text-sm font-light">
                    Vérifiez votre configuration EmailJS ou contactez-nous directement.
                  </p>
                </motion.div>
              )}

              <div className="flex space-x-4 pt-4">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-gradient-to-r from-gold to-gold/80 text-black py-3 rounded-lg font-light hover:from-gold/90 hover:to-gold/70 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Envoi en cours..." : "Envoyer le devis"}
                </motion.button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 border border-gold/30 text-gold-700 rounded-lg hover:bg-gold/10 transition-colors font-light"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
