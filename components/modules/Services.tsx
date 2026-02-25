import { ClientContent } from "@/lib/schema";

export default function Services({ content }: { content: ClientContent }) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2
          className="mb-12 text-center text-3xl font-bold"
          style={{ color: content.colors.secondary }}
        >
          Our Services
        </h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {content.services.map((service) => (
            <div
              key={service.name}
              className="rounded-xl border border-gray-200 p-6 transition-shadow hover:shadow-lg"
            >
              <h3 className="mb-2 text-xl font-semibold">{service.name}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
