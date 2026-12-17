import { useLanguage } from '../context/LanguageContext';
import { whatsappUrl } from '../lib/contact';
import ExternalLink from './ExternalLink';
import { CheckList } from './Icons';
import SectionHead from './SectionHead';

export default function Transfer() {
  const { t } = useLanguage();
  const s = t.transfer;
  return (
    <section id="transfer">
      <div className="wrap">
        <SectionHead title={s.title} intro={s.intro} />
        <div className="transfer">
          {s.cards.map((c) => (
            <article className="tcard" key={c.code}>
              <div className="code">{c.code}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <CheckList items={c.includes} />
              <div className="card-foot">
                <ExternalLink className="btn btn-wa" href={whatsappUrl(t.whatsapp[c.whatsapp])}>
                  {c.cta}
                </ExternalLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
