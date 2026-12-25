import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PRODUCT_IDS, getProductPrice } from "@/lib/pricing";

// The FAQ answers state plan prices as prose, so a price change can miss a language.
describe("About FAQ prices", () => {
  const dir = join(process.cwd(), "src/content/about");
  const files = [
    ...["de", "es", "fr", "id", "ko", "nl", "pt", "zh"].map((l) => join(dir, `${l}.ts`)),
    join(process.cwd(), "src/lib/seo.ts"),
  ];

  it("covers every translated About page", () => {
    const translated = readdirSync(dir).filter((f) => /^[a-z]{2}\.ts$/.test(f));
    expect(translated).toHaveLength(files.length - 1);
  });

  it.each(files)("%s states the current prices", (file) => {
    const line = readFileSync(file, "utf8").split("\n").find((l) => /\b79\D/.test(l) && /99/.test(l) && /15/.test(l));
    const numbers: number[] = (line ?? "").match(/\d+/g)?.map(Number) ?? [];
    for (const id of [PRODUCT_IDS.OPERATIONAL, PRODUCT_IDS.BUSINESS, PRODUCT_IDS.STARTER, PRODUCT_IDS.FULL_STACK]) {
      expect(numbers).toContain(getProductPrice(id));
    }
  });
});
