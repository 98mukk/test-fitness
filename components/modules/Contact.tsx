import { ClientContent } from "@/lib/schema";

export default function Contact({ content }: { content: ClientContent }) {
  return (
    <section className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2
          className="mb-12 text-3xl font-bold"
          style={{ color: content.colors.secondary }}
        >
          Contact Us
        </h2>
        <div className="grid gap-8 text-left sm:grid-cols-2">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                Phone
              </h3>
              <a
                href={`tel:${content.phone}`}
                className="text-lg hover:underline"
                style={{ color: content.colors.primary }}
              >
                {content.phone}
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                Address
              </h3>
              <p className="text-lg text-gray-800">{content.address}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                Hours
              </h3>
              <p className="text-lg text-gray-800">{content.hours}</p>
            </div>
          </div>
          {content.socials && (
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Follow Us
              </h3>
              <div className="flex flex-wrap gap-3">
                {Object.entries(content.socials).map(
                  ([platform, url]) =>
                    url && (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg px-4 py-2 text-sm font-medium capitalize text-white transition-opacity hover:opacity-80"
                        style={{ backgroundColor: content.colors.secondary }}
                      >
                        {platform}
                      </a>
                    )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
