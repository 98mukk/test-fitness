import { ClientContent } from "@/lib/schema";

export default function FAQ({ content }: { content: ClientContent }) {
  if (content.faqs.length === 0) return null;

  return (
    <section className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2
          className="mb-12 text-center text-3xl font-bold"
          style={{ color: content.colors.secondary }}
        >
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {content.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-lg bg-white p-6 shadow-sm"
            >
              <summary className="cursor-pointer text-lg font-semibold list-none flex items-center justify-between">
                {faq.question}
                <span className="ml-2 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
