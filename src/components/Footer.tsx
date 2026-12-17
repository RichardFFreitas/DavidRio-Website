import { useLanguage } from '../context/LanguageContext';
import { GOOGLE_REVIEW_URL, INSTAGRAM_URL, SITE_URL, WHATSAPP_DISPLAY, whatsappUrl } from '../lib/contact';
import ExternalLink from './ExternalLink';

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <span className="wordmark">
              David<span style={{ color: 'var(--accent)' }}>Rio</span>Tour
            </span>
            <p>{f.tagline}</p>
          </div>
          <div>
            <h4>{f.toursTitle}</h4>
            <ul>
              {f.tours.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{f.contactTitle}</h4>
            <ul>
              <li>
                <ExternalLink href={whatsappUrl()}>
                  {f.whatsapp}: {WHATSAPP_DISPLAY}
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={INSTAGRAM_URL}>{f.instagram}: @davidriotour</ExternalLink>
              </li>
              <li>
                <ExternalLink href={GOOGLE_REVIEW_URL}>{f.google}</ExternalLink>
              </li>
              <li>
                <ExternalLink href={SITE_URL}>davidriotour.com.br</ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-base">
          © {new Date().getFullYear()} David Rio Tour · {f.base}
        </div>
      </div>
    </footer>
  );
}
