export function FaqList({
  faqs,
}: {
  faqs: readonly { q: string; a: string }[];
}) {
  return (
    <dl className="mt-8 space-y-4">
      {faqs.map((faq) => (
        <div key={faq.q} className="border-l-4 border-olive bg-white p-5">
          <dt className="font-bold text-navy">{faq.q}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted">{faq.a}</dd>
        </div>
      ))}
    </dl>
  );
}
