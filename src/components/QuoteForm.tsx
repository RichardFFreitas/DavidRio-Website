import { useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { whatsappUrl } from '../lib/contact';
import { WhatsappIcon } from './Icons';
import SectionHead from './SectionHead';

const PEOPLE = ['1', '2', '3', '4', '5', '6'];

/** "2026-12-31" -> "31/12/2026" */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

export default function QuoteForm() {
  const { t } = useLanguage();
  const f = t.form;

  const [serviceIndex, setServiceIndex] = useState(0);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [people, setPeople] = useState('1');
  const [message, setMessage] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const o = f.output;
    const lines = [o.greeting, `${o.service}: ${f.services[serviceIndex].value}`];
    if (name.trim()) lines.push(`${o.name}: ${name.trim()}`);
    if (date) lines.push(`${o.date}: ${formatDate(date)}`);
    lines.push(`${o.people}: ${people === 'more' ? f.peopleMore : people}`);
    if (message.trim()) lines.push(`${o.message}: ${message.trim()}`);
    window.open(whatsappUrl(lines.join('\n')), '_blank', 'noopener');
  }

  return (
    <section className="form-sec" id="orcamento">
      <div className="wrap">
        <SectionHead title={f.title} intro={f.intro} />
        <form className="form-card" onSubmit={handleSubmit}>
          <div className="fgrid">
            <div>
              <label htmlFor="f-service">{f.service}</label>
              <select id="f-service" value={serviceIndex} onChange={(e) => setServiceIndex(Number(e.target.value))}>
                {f.services.map((s, i) => (
                  <option key={s.value} value={i}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-name">{f.name}</label>
              <input
                id="f-name"
                type="text"
                placeholder={f.namePlaceholder}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="f-date">{f.date}</label>
              <input id="f-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label htmlFor="f-people">{f.people}</label>
              <select id="f-people" value={people} onChange={(e) => setPeople(e.target.value)}>
                {PEOPLE.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
                <option value="more">{f.peopleMore}</option>
              </select>
            </div>
            <div className="full">
              <label htmlFor="f-msg">{f.message}</label>
              <textarea
                id="f-msg"
                placeholder={f.messagePlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </div>
          <button className="btn btn-wa" type="submit">
            <WhatsappIcon />
            {f.submit}
          </button>
          <p className="form-note">{f.note}</p>
        </form>
      </div>
    </section>
  );
}
