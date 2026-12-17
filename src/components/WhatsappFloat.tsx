import { useLanguage } from '../context/LanguageContext';
import { whatsappUrl } from '../lib/contact';
import ExternalLink from './ExternalLink';
import { WhatsappIcon } from './Icons';

export default function WhatsappFloat() {
  const { t } = useLanguage();
  return (
    <ExternalLink className="wa-float" href={whatsappUrl(t.whatsapp.general)} aria-label={t.whatsapp.floatLabel}>
      <WhatsappIcon size={30} color="#fff" />
    </ExternalLink>
  );
}
