import { useCallback } from "react";
import { useSelector } from "react-redux";
import { categoryLabel } from "@/lib/product";
import en from "./en";
import ru from "./ru";

// Texts of the interface in every language: en.js and ru.js hold the same
// keys. Product names and descriptions come from the API in English.
const dictionaries = { en, ru };

// "Hello, {name}" + { name: "Ann" } -> "Hello, Ann"
export const translate = (lang, key, vars) => {
  const text = dictionaries[lang]?.[key] ?? en[key] ?? key;
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) => vars[name] ?? match);
};

// const t = useT();  t("cart.title")  t("card.inCart", { count: 2 })
export const useT = () => {
  const lang = useSelector((state) => state.settings.lang);
  return useCallback((key, vars) => translate(lang, key, vars), [lang]);
};

// Name of a product category: translated when the dictionary knows it,
// otherwise made from its address ("home-decoration" -> "Home Decoration")
export const useCategoryLabel = () => {
  const lang = useSelector((state) => state.settings.lang);
  return useCallback(
    (value) =>
      dictionaries[lang]?.[`category.${value}`] ?? categoryLabel(value),
    [lang],
  );
};
