import { MessageCircle } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'

export function WhatsAppButton() {
  const href = getWhatsAppUrl(siteConfig.whatsappMessages.general)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-[0_12px_30px_-10px_rgba(18,140,126,0.7)] transition hover:bg-[#0f7468] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  )
}
