import { ClientContent } from "@/lib/schema";

export default function Hero({ content }: { content: ClientContent }) {
  return (
    <section
      className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center text-white"
      style={{ backgroundColor: content.colors.primary }}
    >
      <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl">
        {content.business_name}
      </h1>
      {content.tagline && (
        <p className="mb-8 max-w-xl text-xl opacity-90">{content.tagline}</p>
      )}
      <div className="flex flex-wrap justify-center gap-4">
        {content.booking_link && (
          <a
            href={content.booking_link}
            className="rounded-lg bg-white px-8 py-3 font-semibold transition-opacity hover:opacity-90"
            style={{ color: content.colors.primary }}
          >
            Book Now
          </a>
        )}
        <a
          href={`tel:${content.phone}`}
          className="rounded-lg border-2 border-white px-8 py-3 font-semibold text-white transition-opacity hover:opacity-80"
        >
          Call {content.phone}
        </a>
      </div>
    </section>
  );
}
