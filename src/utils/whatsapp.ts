import { siteConfig } from '../config/siteConfig'

export function getWhatsAppUrl(message?: string): string {
  const phone = siteConfig.contact.whatsappNumber.replace(/\D/g, '')
  const text = encodeURIComponent(message ?? siteConfig.whatsappMessages.general)
  return `https://wa.me/${phone}?text=${text}`
}

export function openWhatsApp(message?: string): void {
  window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}
