import RuFlag from "@/assets/icons/flag_ru.svg"
import UzFlag from "@/assets/icons/flag_uz.svg"
import type { Language } from "@/types/language"

export const languages: Language[] = [
    {
        value: "uz",
        label: "O'z",
        scr: UzFlag,
    },
    {
        value: "ru",
        label: "Ru",
        scr: RuFlag,
    },
]
