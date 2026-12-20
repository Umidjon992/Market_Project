import { KEYS, local } from "@/lib/storage";
import { ACTIONS } from "../actions";

export const LANGUAGES = ["en", "ru"];
export const THEMES = ["light", "dark"];

// On the first visit the language follows the browser
const browserLanguage = () => {
  const language = typeof navigator === "undefined" ? "" : navigator.language;
  return language?.toLowerCase().startsWith("ru") ? "ru" : "en";
};

const saved = local.get(KEYS.settings, {});

// Language of the interface and the colour theme
const initialState = {
  lang: LANGUAGES.includes(saved.lang) ? saved.lang : browserLanguage(),
  theme: THEMES.includes(saved.theme) ? saved.theme : "light",
};

export const settingsReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTIONS.languageSet:
      return LANGUAGES.includes(action.payload)
        ? { ...state, lang: action.payload }
        : state;

    case ACTIONS.themeSet:
      return THEMES.includes(action.payload)
        ? { ...state, theme: action.payload }
        : state;

    default:
      return state;
  }
};
