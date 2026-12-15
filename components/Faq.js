import JsonLd from './JsonLd';

export default function Faq({ items, eyebrow = 'Good to know', title = 'Frequently asked questions' }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  };
  return (
    <section className="section">
      <JsonLd data={ld} />
      <p className="eyebrow text-center">{eyebrow}</p>
      <h2 className="h2 mt-3 text-center">{title}</h2>
      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {items.map((x) => (
          <details key={x.q} className="glass group rounded-2xl px-6 py-4 open:bg-white/10">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg [&::-webkit-details-marker]:hidden">
              {x.q}
              <span className="text-gold transition-transform duration-300 group-open:rotate-45">＋</span>
            </summary>
            <p className="mt-3 leading-relaxed opacity-80">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
