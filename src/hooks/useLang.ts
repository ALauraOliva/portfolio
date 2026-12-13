import { useContext } from "react";
import { langContext } from "../context/langContextInstance";

export function useLang() {
  const ctx = useContext(langContext);
  if (!ctx) {
    throw new Error("useLang must be used within a LangProvider");
  }
  return ctx;
}
