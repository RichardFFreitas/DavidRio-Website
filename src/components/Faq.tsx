import { useLanguage } from '../context/LanguageContext';
import SectionHead from './SectionHead';

export default function Faq() {
  const { t } = useLanguage();
  return (
    <section id="faq">
      <div className="wrap">
        <SectionHead title={t.faq.title} />
        <div className="faq">
          {t.faq.items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <span className="arr" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="a">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
