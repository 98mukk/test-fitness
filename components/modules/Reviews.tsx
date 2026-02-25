import { ClientContent } from "@/lib/schema";

function Stars({ count }: { count: number }) {
  return (
    <div className="mb-3 flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={i < count ? "text-yellow-400" : "text-gray-300"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function Reviews({ content }: { content: ClientContent }) {
  if (content.testimonials.length === 0) return null;

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2
          className="mb-12 text-center text-3xl font-bold"
          style={{ color: content.colors.secondary }}
        >
          What Our Clients Say
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {content.testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="rounded-xl border border-gray-200 p-6"
            >
              {t.rating && <Stars count={t.rating} />}
              <p className="mb-4 text-gray-700">&ldquo;{t.quote}&rdquo;</p>
              <cite className="text-sm font-semibold not-italic text-gray-900">
                &mdash; {t.name}
              </cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
