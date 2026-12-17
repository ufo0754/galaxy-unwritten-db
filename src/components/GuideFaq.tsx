type Question = { name: string; acceptedAnswer: { text: string } };

export function GuideFaq({ questions }: { questions: readonly Question[] }) {
  return (
    <section aria-labelledby="guide-faq" className="space-y-3 text-[var(--ap-text,inherit)]">
      <h2 id="guide-faq" className="text-lg font-semibold">Frequently asked questions</h2>
      {questions.map(({ name, acceptedAnswer }) => (
        <details key={name} className="rounded-xl border border-zinc-500/30 px-4">
          <summary className="cursor-pointer py-3 text-sm font-semibold focus-visible:underline">
            {name}
          </summary>
          <p className="pb-4 text-sm leading-relaxed break-words [overflow-wrap:anywhere]">
            {acceptedAnswer.text}
          </p>
        </details>
      ))}
    </section>
  );
}
