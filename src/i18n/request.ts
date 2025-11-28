import i18n from "i18next"
import Cookies from "js-cookie"
import { initReactI18next } from "react-i18next"
import { COOKIES } from "../lib/constants/cookies"
import ru from "../locales/ru.json"
import uz from "../locales/uz.json"

const resources = {
    ru: { translation: ru },
    uz: { translation: uz },
}

const getInitialLanguage = () => {
    const storedLanguage = Cookies.get(COOKIES.LANGUAGE) // Cookie'dan tilni olish
    return storedLanguage || "uz" // Agar til cookie'da bo'lmasa, inglizcha tilni tanlash
}

i18n.use(initReactI18next) // React bilan integratsiya
    .init({
        resources,
        lng: getInitialLanguage(), // Boshlang'ich tilni olish
        fallbackLng: "uz", // Agar kerakli til topilmasa
        interpolation: { escapeValue: false },
    })

export default i18n
