import { createContext } from "react";
import messagesEnglish from "../lang/en-US.json";
import { Language } from "../types/portfolio";

export type AppMessages = typeof messagesEnglish;

export interface LangContextValue {
  language: Language;
  messages: AppMessages;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

export const langContext = createContext<LangContextValue | undefined>(undefined);
