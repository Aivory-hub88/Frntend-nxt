import { describe, expect, it } from "vitest";
import { ALL_LOCALES } from "@/lib/localeAlternates";
import { LOCALES, setHtmlLang } from "../../scripts/set-html-lang.mjs";

const page = '<!DOCTYPE html><html lang="en" class="a"><body></body></html>';

describe("set-html-lang", () => {
  it("covers every translated locale", () => {
    expect([...LOCALES].sort()).toEqual(ALL_LOCALES.filter((l) => l !== "en").sort());
  });

  it("sets the language, and the direction for Arabic", () => {
    expect(setHtmlLang(page, "id")).toContain('<html lang="id" class="a">');
    expect(setHtmlLang(page, "ar")).toContain('<html lang="ar" dir="rtl" class="a">');
  });

  it("can run twice", () => {
    expect(setHtmlLang(setHtmlLang(page, "ar"), "ar")).toBe(setHtmlLang(page, "ar"));
  });

  it("fails when the tag is not there", () => {
    expect(() => setHtmlLang("<html>", "id")).toThrow();
  });
});
