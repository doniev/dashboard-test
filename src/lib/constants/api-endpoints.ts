export const API = {
    ADMIN: {
        AUTH: {
            LOGIN: {
                INDEX: "admin/auth/login",
            },
            REFRESH_TOKEN: {
                INDEX: "admin/auth/refresh-token",
            },
            LOGOUT: {
                INDEX: "admin/auth/logout",
            },
        },
        MENU: {
            CATEGORIES: {
                INDEX: "admin/menu/categories",
                ID: {
                    INDEX: "admin/menu/categories/{id}",
                },
            },
            PRODUCTS: {
                INDEX: "admin/menu/products",
                ID: {
                    INDEX: "admin/menu/products/{id}",
                },
            },
            PRODUCT: {
                INDEX: "admin/menu/product",
                ID: {
                    INDEX: "admin/menu/product/{id}",
                },
            },
            IMPORT_CATEGORIES_AND_PRODUCTS: {
                INDEX: "admin/menu/import-categories-and-products",
            },
        },
        ORGANIZATION: {
            LIST: {
                INDEX: "admin/organization/list",
                ID: {
                    INDEX: "admin/organization/list/{id}",
                },
            },
            IMPORT: {
                INDEX: "admin/organization/import",
            },
        },
        BANNER: {
            LIST: {
                INDEX: "admin/banner/list",
            },
            UPDATE: {
                ID: {
                    INDEX: "admin/banner/update/{id}",
                },
            },
            CREATE: {
                INDEX: "admin/banner/create",
            },
            DELETE: {
                ID: {
                    INDEX: "admin/banner/delete/{id}",
                },
            },
        },
        NOTIFICATION: {
            INDEX: "admin/notification",
            ID: {
                INDEX: "admin/notification/{id}",
            },
        },
        USERS: {
            ALL: {
                INDEX: "admin/users/all",
            },
            ID: {
                INDEX: "admin/users/{id}",
            },
        },
        LOYALTY: {
            INDEX: "admin/loyalty",
            ALL: {
                INDEX: "admin/loyalty/all",
            },
            ID: {
                INDEX: "admin/loyalty/{id}",
            },
        },
        FAQS: {
            INDEX: "admin/faqs",
            ID: {
                INDEX: "admin/faqs/{id}",
            },
        },
        FEEDBACKS: {
            INDEX: "admin/feedbacks",
            ID: "admin/feedbacks/{id}",
        },
    },
    EXTRA: {
        MEDIA: {
            UPLOAD: {
                INDEX: "extra/media/upload",
            },
        },
    },
} as const
