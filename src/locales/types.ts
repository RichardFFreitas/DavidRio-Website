export type Language = 'pt-BR' | 'en-US' | 'es-ES';

/** Prefilled WhatsApp messages, as plain text (encoded when the link is built). */
export type WhatsappMessages = {
  general: string;
  sunrise: string;
  rocinha: string;
  cityTour: string;
  special: string;
  transferGig: string;
  transferSdu: string;
  about: string;
};

export type WhatsappKey = keyof WhatsappMessages;

export type Tour = {
  image: string;
  imageAlt: string;
  priceLabel: string;
  price: string;
  /** Unit shown after the price, e.g. "/ pessoa". Omit for "sob consulta". */
  per?: string;
  hot?: string;
  chips: string[];
  title: string;
  desc: string;
  includes: string[];
  cta: string;
  whatsapp: WhatsappKey;
};

export type Translations = {
  meta: { title: string; description: string };
  nav: {
    ariaLabel: string;
    tours: string;
    transfer: string;
    reviews: string;
    about: string;
    faq: string;
    whatsapp: string;
    language: string;
  };
  whatsapp: WhatsappMessages & { floatLabel: string };
  hero: {
    imageAlt: string;
    rating: string;
    titleStart: string;
    titleHighlight: string;
    sub: string;
    ctaTours: string;
    ctaWhatsapp: string;
    points: string[];
  };
  trust: { value: string; label: string }[];
  tours: {
    title: string;
    intro: string;
    quickReply: string;
    featured: Tour;
    others: Tour[];
  };
  route: {
    title: string;
    intro: string;
    gallery: { image: string; alt: string; caption: string }[];
    spots: string[];
  };
  special: { title: string; text: string; cta: string };
  transfer: {
    title: string;
    intro: string;
    cards: {
      code: string;
      title: string;
      text: string;
      includes: string[];
      cta: string;
      whatsapp: WhatsappKey;
    }[];
  };
  reviews: {
    title: string;
    intro: string;
    score: string;
    count: string;
    rateCta: string;
    source: string;
    items: { quote: string; name: string }[];
    footnote: string;
  };
  about: {
    imageAlt: string;
    title: string;
    paragraph1: string;
    paragraph2Before: string;
    paragraph2After: string;
    facts: { value: string; label: string }[];
    follow: string;
    talk: string;
  };
  form: {
    title: string;
    intro: string;
    service: string;
    services: { value: string; label: string }[];
    name: string;
    namePlaceholder: string;
    date: string;
    people: string;
    peopleMore: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    note: string;
    /** Labels used in the WhatsApp message the form builds. */
    output: {
      greeting: string;
      service: string;
      name: string;
      date: string;
      people: string;
      message: string;
    };
  };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: {
    tagline: string;
    toursTitle: string;
    tours: { label: string; href: string }[];
    contactTitle: string;
    whatsapp: string;
    instagram: string;
    google: string;
    base: string;
  };
};
