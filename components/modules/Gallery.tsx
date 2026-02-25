import { ClientContent } from "@/lib/schema";

export default function Gallery({ content }: { content: ClientContent }) {
  if (content.images.length === 0) return null;

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2
          className="mb-12 text-center text-3xl font-bold"
          style={{ color: content.colors.secondary }}
        >
          Gallery
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.images.map((img) => (
            <div
              key={img.url}
              className="aspect-video overflow-hidden rounded-xl bg-gray-200"
            >
              {/* Placeholder until real images are provided */}
              <div className="flex h-full items-center justify-center text-sm text-gray-500">
                {img.alt}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
