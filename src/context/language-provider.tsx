/* eslint-disable react-x/no-unstable-context-value */
import i18n from "@/i18n/request"
import { COOKIES } from "@/lib/constants/cookies"
import { languages } from "@/lib/constants/options"
import type { Language } from "@/types/language"
import Cookies from "js-cookie"
import React, { useCallback, useEffect, useState } from "react"
import { LanguageContext } from "./language-context"

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    // const router = useRouter()

    const [language, setLanguageState] = useState<Language>(() => {
        const cookieValue = Cookies.get(COOKIES.LANGUAGE)
        const found = languages.find((l) => l.value === cookieValue)
        return found ?? languages[0]
    })

    const setLanguage = useCallback((lang: Language) => {
        Cookies.set(COOKIES.LANGUAGE, lang.value)
        setLanguageState(lang)
        i18n.changeLanguage(lang.value)
        // router.invalidate()
    }, [])

    useEffect(() => {
        const cookieValue = Cookies.get(COOKIES.LANGUAGE)
        const found = languages.find((l) => l.value === cookieValue)
        setLanguageState(found ?? languages[0])
        i18n.changeLanguage(found?.value ?? languages[0].value)
    }, [])

    return (
        <LanguageContext value={{ language, setLanguage }}>
            {children}
        </LanguageContext>
    )
}
