import type { QrContentType } from '@qrevermore/qr';
import {
  CalendarDays,
  Contact,
  Euro,
  HandCoins,
  ImagePlus,
  IndianRupee,
  Link,
  type LucideIcon,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Package,
  Palette,
  Phone,
  ReceiptText,
  Share2,
  Star,
  Type,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react';

import type { ToolSlug } from '@/content/tools/types.ts';

/** One icon per content type, in the type picker and on the cards that link to the type pages. */
export const TYPE_ICONS: Record<QrContentType, LucideIcon> = {
  url: Link,
  text: Type,
  wifi: Wifi,
  vcard: Contact,
  email: Mail,
  sms: MessageSquareText,
  phone: Phone,
  whatsapp: MessageCircle,
  location: MapPin,
  event: CalendarDays,
  social: Share2,
  review: Star,
  sepa: Euro,
  'swiss-qr-bill': ReceiptText,
  pix: HandCoins,
  upi: IndianRupee,
  'gs1-digital-link': Package,
};

/** Same, for the pages made for one use. */
export const TOOL_ICONS: Record<ToolSlug, LucideIcon> = {
  'qr-code-with-logo': ImagePlus,
  'restaurant-menu-qr-code': UtensilsCrossed,
  'colored-qr-code': Palette,
};
