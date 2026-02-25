import { z } from "zod";

export const modulesSchema = z.object({
  hero: z.boolean().default(true),
  services: z.boolean().default(true),
  pricing: z.boolean().default(true),
  reviews: z.boolean().default(true),
  faq: z.boolean().default(true),
  gallery: z.boolean().default(true),
  contact: z.boolean().default(true),
  booking: z.boolean().default(true),
});

export const serviceSchema = z.object({
  name: z.string(),
  description: z.string(),
  price: z.string().optional(),
});

export const testimonialSchema = z.object({
  name: z.string(),
  quote: z.string(),
  rating: z.number().min(1).max(5).optional(),
});

export const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export const imageSchema = z.object({
  url: z.string(),
  alt: z.string(),
});

export const contentSchema = z.object({
  business_name: z.string(),
  niche: z.string(),
  tagline: z.string().optional(),
  colors: z.object({
    primary: z.string(),
    secondary: z.string(),
    accent: z.string().optional(),
  }),
  phone: z.string(),
  address: z.string(),
  hours: z.string(),
  booking_link: z.string().url().optional(),
  socials: z
    .object({
      facebook: z.string().optional(),
      instagram: z.string().optional(),
      twitter: z.string().optional(),
      youtube: z.string().optional(),
      linkedin: z.string().optional(),
    })
    .optional(),
  services: z.array(serviceSchema),
  testimonials: z.array(testimonialSchema),
  faqs: z.array(faqSchema),
  images: z.array(imageSchema),
  modules: modulesSchema,
});

export type ClientContent = z.infer<typeof contentSchema>;
export type Modules = z.infer<typeof modulesSchema>;
