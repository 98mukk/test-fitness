import { ClientContent } from "@/lib/schema";

export default function Booking({ content }: { content: ClientContent }) {
  if (!content.booking_link) return null;

  return (
    <section
      className="px-6 py-20 text-center text-white"
      style={{ backgroundColor: content.colors.secondary }}
    >
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-4 text-3xl font-bold">Ready to Get Started?</h2>
        <p className="mb-8 text-lg opacity-90">
          Book your appointment with {content.business_name} today.
        </p>
        <a
          href={content.booking_link}
          className="inline-block rounded-lg bg-white px-10 py-4 text-lg font-semibold transition-opacity hover:opacity-90"
          style={{ color: content.colors.secondary }}
        >
          Book Now
        </a>
      </div>
    </section>
  );
}
