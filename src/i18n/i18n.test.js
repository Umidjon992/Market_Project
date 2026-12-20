import { describe, expect, it } from "vitest";
import { translate } from "./index";
import en from "./en";
import ru from "./ru";

const placeholders = (text) => (text.match(/\{\w+\}/g) || []).sort();

describe("i18n", () => {
  it("has every English text in Russian too", () => {
    const missing = Object.keys(en).filter((key) => !(key in ru));
    expect(missing).toEqual([]);
  });

  it("has no Russian text without an English one (categories aside)", () => {
    const extra = Object.keys(ru).filter(
      (key) => !(key in en) && !key.startsWith("category."),
    );
    expect(extra).toEqual([]);
  });

  it("keeps the same {placeholders} in both languages", () => {
    const different = Object.keys(en).filter(
      (key) => placeholders(en[key]).join() !== placeholders(ru[key]).join(),
    );
    expect(different).toEqual([]);
  });

  it("puts values into a text", () => {
    expect(translate("en", "card.inCart", { count: 2 })).toBe("In cart: 2");
    expect(translate("ru", "card.inCart", { count: 2 })).toBe("В корзине: 2");
  });

  it("falls back to English, then to the key", () => {
    expect(translate("de", "nav.home")).toBe("Home");
    expect(translate("en", "no.such.key")).toBe("no.such.key");
  });
});
