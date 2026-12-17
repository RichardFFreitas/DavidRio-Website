import { useLanguage } from '../context/LanguageContext';
import { whatsappUrl } from '../lib/contact';
import type { Tour } from '../locales/types';
import ExternalLink from './ExternalLink';
import { CheckList } from './Icons';
import SectionHead from './SectionHead';

function TourCard({ tour, featured, quickReply }: { tour: Tour; featured?: boolean; quickReply?: string }) {
  const { t } = useLanguage();
  return (
    <article className={featured ? 'featured' : 'card'}>
      <div className="ph">
        <img src={tour.image} alt={tour.imageAlt} loading="lazy" />
        <div className="price-tag">
          <div className="from">{tour.priceLabel}</div>
          <div>
            <span className="val">{tour.price}</span>
            {tour.per && <span className="per"> {tour.per}</span>}
          </div>
        </div>
      </div>
      <div className="body">
        <div className="tag-row">
          {tour.hot && <span className="chip hot">{tour.hot}</span>}
          {tour.chips.map((c) => (
            <span className="chip" key={c}>
              {c}
            </span>
          ))}
        </div>
        <h3>{tour.title}</h3>
        <p className="desc">{tour.desc}</p>
        <CheckList items={tour.includes} />
        <div className="card-foot">
          <ExternalLink className="btn btn-wa" href={whatsappUrl(t.whatsapp[tour.whatsapp])}>
            {tour.cta}
          </ExternalLink>
          {quickReply && <span className="note">{quickReply}</span>}
        </div>
      </div>
    </article>
  );
}

export default function Tours() {
  const { t } = useLanguage();
  const s = t.tours;
  return (
    <section id="passeios">
      <div className="wrap">
        <SectionHead title={s.title} intro={s.intro} />
        <TourCard tour={s.featured} featured quickReply={s.quickReply} />
        <div className="grid2">
          {s.others.map((tour) => (
            <TourCard key={tour.title} tour={tour} />
          ))}
        </div>
      </div>
    </section>
  );
}
