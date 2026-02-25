# Site Core — Modular Site Factory

A Next.js "site factory" that renders a complete business website from a JSON content packet. Each client gets their own content folder — swap `CLIENT_SLUG` to switch between sites.

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000 renders demo-gym by default
```

## Switching Clients

Set the `CLIENT_SLUG` environment variable to the folder name under `clients/`:

```bash
# Option 1: inline
CLIENT_SLUG=demo-therapy npm run dev

# Option 2: .env.local (create this file in the project root)
echo "CLIENT_SLUG=demo-therapy" > .env.local
npm run dev
```

Available demo clients: `demo-gym`, `demo-therapy`

## Adding a New Client

1. Create a folder: `clients/<your-slug>/`
2. Add a `content.json` file following the schema (copy an existing one as a template)
3. Run with `CLIENT_SLUG=<your-slug> npm run dev`

### Content Packet Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `business_name` | string | yes | Business display name |
| `niche` | string | yes | Business category (e.g. "gym", "therapy") |
| `tagline` | string | no | Hero subtitle |
| `colors.primary` | string | yes | Primary brand color (hex) |
| `colors.secondary` | string | yes | Secondary brand color (hex) |
| `colors.accent` | string | no | Accent color (hex) |
| `phone` | string | yes | Phone number |
| `address` | string | yes | Business address |
| `hours` | string | yes | Operating hours |
| `booking_link` | string (URL) | no | Online booking URL |
| `socials` | object | no | Social media URLs (facebook, instagram, twitter, youtube, linkedin) |
| `services[]` | array | yes | Services with name, description, optional price |
| `testimonials[]` | array | yes | Reviews with name, quote, optional rating (1-5) |
| `faqs[]` | array | yes | FAQ items with question and answer |
| `images[]` | array | yes | Images with url and alt text |
| `modules` | object | yes | Toggle modules on/off (see below) |

### Module Toggles

Control which sections render by setting `true` or `false`:

```json
"modules": {
  "hero": true,
  "services": true,
  "pricing": true,
  "reviews": true,
  "faq": true,
  "gallery": true,
  "contact": true,
  "booking": true
}
```

## Project Structure

```
clients/
  demo-gym/content.json        # Gym client content
  demo-therapy/content.json    # Therapy client content
components/modules/
  Hero.tsx                     # Hero banner with CTA
  Services.tsx                 # Service cards
  Pricing.tsx                  # Pricing grid
  Reviews.tsx                  # Testimonial cards
  FAQ.tsx                      # Accordion FAQ
  Gallery.tsx                  # Image gallery
  Contact.tsx                  # Contact info + socials
  Booking.tsx                  # Booking CTA section
lib/
  schema.ts                    # Zod schema + TypeScript types
  loadContent.ts               # Content loader + validator
app/
  page.tsx                     # Page Composer
  layout.tsx                   # Root layout with dynamic metadata
```
