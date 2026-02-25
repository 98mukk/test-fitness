import fs from "fs";
import path from "path";
import { contentSchema, type ClientContent } from "./schema";

export function loadContent(): ClientContent {
  const slug = process.env.CLIENT_SLUG || "demo-gym";
  const filePath = path.join(process.cwd(), "clients", slug, "content.json");

  if (!fs.existsSync(filePath)) {
    throw new Error(
      `Client content not found: clients/${slug}/content.json. ` +
        `Make sure CLIENT_SLUG is set to a valid client folder name.`
    );
  }

  const raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const result = contentSchema.safeParse(raw);

  if (!result.success) {
    throw new Error(
      `Invalid content for client "${slug}":\n${result.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n")}`
    );
  }

  return result.data;
}
