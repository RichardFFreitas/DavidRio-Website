import { useLanguage } from '../context/LanguageContext';
import { GOOGLE_REVIEW_URL } from '../lib/contact';
import ExternalLink from './ExternalLink';
import { Stars } from './Icons';
import SectionHead from './SectionHead';

export default function Reviews() {
  const { t } = useLanguage();
  const r = t.reviews;
  return (
    <section className="reviews" id="avaliacoes">
      <div className="wrap">
        <SectionHead title={r.title} intro={r.intro} />
        <div className="score-row">
          <div className="score">{r.score}</div>
          <div>
            <Stars />
            <div className="cnt">{r.count}</div>
          </div>
          <ExternalLink className="btn" href={GOOGLE_REVIEW_URL}>
            {r.rateCta}
          </ExternalLink>
        </div>
        <div className="rgrid">
          {r.items.map((item) => (
            <article className="rcard" key={item.name}>
              <Stars />
              <blockquote>“{item.quote}”</blockquote>
              <div className="who">{item.name}</div>
              <div className="src">{r.source}</div>
            </article>
          ))}
        </div>
        <p className="reviews-foot">{r.footnote}</p>
      </div>
    </section>
  );
}
