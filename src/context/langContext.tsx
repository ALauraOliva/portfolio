import React, { useCallback, useEffect, useMemo, useState } from "react";
import { IntlProvider } from "react-intl";
import messagesEnglish from "../lang/en-US.json";
import messagesSpanish from "../lang/es-ES.json";
import { Language } from "../types/portfolio";
import { AppMessages, langContext, LangContextValue } from "./langContextInstance";

const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en-US");

  const messages = useMemo<AppMessages>(
    () => (language === "es-ES" ? messagesSpanish : messagesEnglish),
    [language]
  );

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === "en-US" ? "es-ES" : "en-US"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "es-ES" ? "es" : "en";
  }, [language]);

  const value = useMemo<LangContextValue>(
    () => ({
      language,
      messages,
      setLanguage,
      toggleLanguage,
    }),
    [language, messages, setLanguage, toggleLanguage]
  );

  return (
    <langContext.Provider value={value}>
      <IntlProvider locale={language}>{children}</IntlProvider>
    </langContext.Provider>
  );
};

export { LangProvider };
