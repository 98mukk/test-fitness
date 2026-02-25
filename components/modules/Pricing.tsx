import { ClientContent } from "@/lib/schema";

export default function Pricing({ content }: { content: ClientContent }) {
  const servicesWithPrices = content.services.filter((s) => s.price);

  if (servicesWithPrices.length === 0) return null;

  return (
    <section className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2
          className="mb-12 text-center text-3xl font-bold"
          style={{ color: content.colors.secondary }}
        >
          Pricing
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesWithPrices.map((service) => (
            <div
              key={service.name}
              className="flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-sm"
            >
              <h3 className="mb-3 text-lg font-semibold">{service.name}</h3>
              <p
                className="text-2xl font-bold"
                style={{ color: content.colors.primary }}
              >
                {service.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
