export const WHATSAPP_NUMBER = '5521964347749';
export const WHATSAPP_DISPLAY = '+55 21 96434-7749';
export const INSTAGRAM_URL = 'https://www.instagram.com/davidriotour';
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CSO7QAsuNtihEAE/review';
export const SITE_URL = 'https://www.davidriotour.com.br/';

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
