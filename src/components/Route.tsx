import { useLanguage } from '../context/LanguageContext';
import SectionHead from './SectionHead';

export default function Route() {
  const { t } = useLanguage();
  const r = t.route;
  return (
    <section className="roteiro">
      <div className="wrap">
        <SectionHead title={r.title} intro={r.intro} />
        <div className="gal">
          {r.gallery.map((g) => (
            <figure key={g.image}>
              <img src={g.image} alt={g.alt} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="spots">
          {r.spots.map((s) => (
            <li className="chip" key={s}>
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
