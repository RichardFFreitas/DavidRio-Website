import { useLanguage } from '../context/LanguageContext';
import { whatsappUrl } from '../lib/contact';
import ExternalLink from './ExternalLink';

export default function SpecialExperience() {
  const { t } = useLanguage();
  return (
    <section className="special-sec">
      <div className="wrap">
        <div className="special">
          <h3>{t.special.title}</h3>
          <p>{t.special.text}</p>
          <ExternalLink className="btn" href={whatsappUrl(t.whatsapp.special)}>
            {t.special.cta}
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
