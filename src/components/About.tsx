import { useLanguage } from '../context/LanguageContext';
import { INSTAGRAM_URL, whatsappUrl } from '../lib/contact';
import ExternalLink from './ExternalLink';

export default function About() {
  const { t } = useLanguage();
  const a = t.about;
  return (
    <section id="sobre">
      <div className="wrap about">
        <div className="ph">
          <img src="/assets/site/hero.jpg" alt={a.imageAlt} loading="lazy" />
        </div>
        <div>
          <h2>{a.title}</h2>
          <p>{a.paragraph1}</p>
          <p>
            {a.paragraph2Before} <strong>@davidriotour</strong> {a.paragraph2After}
          </p>
          <div className="facts">
            {a.facts.map((f) => (
              <div className="fact" key={f.value}>
                <div className="n">{f.value}</div>
                <div className="l">{f.label}</div>
              </div>
            ))}
          </div>
          <div className="card-foot">
            <ExternalLink className="btn btn-ghost" href={INSTAGRAM_URL}>
              {a.follow}
            </ExternalLink>
            <ExternalLink className="btn btn-wa" href={whatsappUrl(t.whatsapp.about)}>
              {a.talk}
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
