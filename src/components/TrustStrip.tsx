import { useLanguage } from '../context/LanguageContext';

export default function TrustStrip() {
  const { t } = useLanguage();
  return (
    <div className="trust">
      <div className="wrap trust-in">
        {t.trust.map((item) => (
          <div className="t" key={item.label}>
            <div className="n">{item.value}</div>
            <div className="l">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
