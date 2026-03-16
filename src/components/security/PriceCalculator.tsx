// Import depuis securityProducts ou comfortProducts (même structure)
import type { Currency } from "@/data/securityProducts"
import { exchangeRates } from "@/data/securityProducts"

interface PriceCalculatorProps {
  totalPrice: number
  currency: Currency
  onCurrencyChange: (currency: Currency) => void
}

export function PriceCalculator({ totalPrice, currency, onCurrencyChange }: PriceCalculatorProps) {
  const convertedPrice = totalPrice * exchangeRates[currency]

  const formatPrice = (price: number, curr: Currency) => {
    if (curr === "FCFA" || curr === "XOF") {
      return `${price.toLocaleString("fr-FR")} ${curr}`
    } else if (curr === "EUR") {
      return `€${convertedPrice.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    } else if (curr === "USD") {
      return `$${convertedPrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    } else if (curr === "GBP") {
      return `£${convertedPrice.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    } else if (curr === "MAD") {
      return `${convertedPrice.toLocaleString("fr-FR")} ${curr}`
    }
    return `${price.toLocaleString()} ${curr}`
  }

  return (
    <div className="flex items-center space-x-4">
      <select
        value={currency}
        onChange={(e) => onCurrencyChange(e.target.value as Currency)}
        className="bg-white/10 text-white border border-gold/50 rounded-lg px-4 py-2 focus:outline-none focus:border-gold transition-colors"
      >
        {Object.keys(exchangeRates).map((curr) => (
          <option key={curr} value={curr} className="bg-black text-white">
            {curr}
          </option>
        ))}
      </select>
      <span className="text-gold-400 font-light text-lg">
        {formatPrice(convertedPrice, currency)}
      </span>
    </div>
  )
}
