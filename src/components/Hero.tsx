import { useLanguage } from '../context/LanguageContext';
import { whatsappUrl } from '../lib/contact';
import ExternalLink from './ExternalLink';
import { CheckIcon, Stars, WhatsappIcon } from './Icons';

export default function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <div className="hero">
      <img className="bg" src="/assets/site/hero.jpg" alt={h.imageAlt} />
      <div className="wrap hero-in">
        <div className="hero-badge">
          <Stars />
          <span>{h.rating}</span>
        </div>
        <h1>
          {h.titleStart} <em>{h.titleHighlight}</em>
        </h1>
        <p className="sub">{h.sub}</p>
        <div className="hero-ctas">
          <a className="btn btn-accent" href="#passeios">
            {h.ctaTours}
          </a>
          <ExternalLink className="btn btn-wa" href={whatsappUrl(t.whatsapp.general)}>
            <WhatsappIcon />
            {h.ctaWhatsapp}
          </ExternalLink>
        </div>
        <div className="hero-points">
          <ul>
            {h.points.map((p) => (
              <li key={p}>
                <CheckIcon color="#ffb25e" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
