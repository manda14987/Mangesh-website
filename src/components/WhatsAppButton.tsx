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
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/35 transition hover:scale-105 hover:bg-[#1ebe57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  )
}
