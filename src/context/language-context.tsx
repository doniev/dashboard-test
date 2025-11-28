import type { Language } from "@/types/language"
import { createContext } from "react"

export interface LanguageContextType {
    language: Language
    setLanguage: (lang: Language) => void
}

// Initial context: undefined (buni hook ichida tekshiramiz)
export const LanguageContext = createContext<LanguageContextType | undefined>(
    undefined,
)
