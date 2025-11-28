export interface IProfile {
    fullname: string
    phone_number: string
    email: string
    image: string
    birthdate: string
    state: null
    city: null
    auth_type: "via_email" | "via_phone" | "via_apple_id"
    ball: number
    device_id: string
    gender: "male" | "female"
    favourites_count: number
    basket_count: number
    language: "uz" | "en" | "ru"
    role: "superuser" | "admin" | "employee" | "operator"
}
