import { useLanguage } from '../context/LanguageContext';
import { whatsappUrl } from '../lib/contact';
import type { Language } from '../locales/types';
import ExternalLink from './ExternalLink';

const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: 'pt-BR', label: 'Português', flag: '/assets/flags/Brasil.png' },
  { code: 'en-US', label: 'English', flag: '/assets/flags/EstadosUnidos.png' },
  { code: 'es-ES', label: 'Español', flag: '/assets/flags/Espanha.png' },
];

export default function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <a className="wordmark" href="#topo">
          David<span>Rio</span>Tour
        </a>
        <nav className="topnav" aria-label={t.nav.ariaLabel}>
          <a href="#passeios">{t.nav.tours}</a>
          <a href="#transfer">{t.nav.transfer}</a>
          <a href="#avaliacoes">{t.nav.reviews}</a>
          <a href="#sobre">{t.nav.about}</a>
          <a href="#faq">{t.nav.faq}</a>
        </nav>
        <div className="lang" role="group" aria-label={t.nav.language}>
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              lang={l.code}
              aria-pressed={language === l.code}
              aria-label={l.label}
              title={l.label}
              onClick={() => setLanguage(l.code)}
            >
              <img src={l.flag} alt="" width={24} height={16} />
            </button>
          ))}
        </div>
        <ExternalLink className="btn btn-wa btn-sm" href={whatsappUrl(t.whatsapp.general)}>
          {t.nav.whatsapp}
        </ExternalLink>
      </div>
    </header>
  );
}
