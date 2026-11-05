import { HOMEPAGE_COPY } from "@/lib/homepage-copy";
import { TAROT_CARDS } from "@/lib/tarot-cards";

const EXAMPLE_CARD_NAMES = ["The Hermit", "Justice", "Temperance", "Strength"];

export default function HomepageReadingExample({ language }: { language: keyof typeof HOMEPAGE_COPY }) {
  const copy = HOMEPAGE_COPY[language];

  return (
    <section className="mx-auto mt-10 max-w-3xl text-left" aria-labelledby="homepage-value-title">
      <div className="px-2 pb-6 sm:px-4">
        <h2 id="homepage-value-title" className="ghibli-title text-xl text-amber-800 md:text-2xl">{copy.valueTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-amber-900/80 md:text-base">{copy.value}</p>
      </div>
      <article className="rounded-3xl border border-amber-200 bg-amber-50/80 p-5 shadow-sm sm:p-8" aria-labelledby="homepage-example-title">
        <h3 id="homepage-example-title" className="inline-block rounded-full border border-amber-300 bg-amber-100/70 px-3 py-1 text-sm font-bold text-amber-800">{copy.example}</h3>
        <p className="mt-3 text-xs leading-relaxed text-amber-900/70">{copy.note}</p>
        <blockquote className="ghibli-title mb-2 mt-6 text-lg leading-relaxed text-amber-900">“{copy.question}”</blockquote>
        <ol className="divide-y divide-amber-200/70">
          {copy.cards.map((card, index) => {
            const artwork = TAROT_CARDS.find(item => item.name === EXAMPLE_CARD_NAMES[index]);
            return (
              <li key={card.position} className="flex items-start gap-4 py-5">
                {artwork && <img src={artwork.imageUrl} alt="" loading="lazy" className="h-auto w-14 shrink-0 rounded-lg shadow-sm sm:w-20" />}
                <div className="min-w-0">
                  <p className="text-xs font-bold text-amber-700">{String(index + 1).padStart(2, "0")} · {card.position}</p>
                  <h4 className="mt-1 font-bold text-amber-900">{card.name} <span className="text-xs font-normal text-amber-800/80">· {copy.upright}</span></h4>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-amber-900">{card.meaning}</p>
                  <p className="mt-1 text-sm leading-relaxed text-amber-900/80">{card.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-2 rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4 sm:p-5">
          <h4 className="font-bold text-emerald-900">{copy.summaryTitle}</h4>
          <p className="mt-2 text-sm leading-relaxed text-emerald-950/80">{copy.summary}</p>
        </div>
      </article>
    </section>
  );
}
