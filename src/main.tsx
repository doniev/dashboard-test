import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createRouter, RouterProvider } from "@tanstack/react-router"
import { Suspense } from "react"
import { createRoot } from "react-dom/client"
import { I18nextProvider } from "react-i18next"
import Loader from "./components/ui/loader"
import { Toaster } from "./components/ui/sonner"
import { TooltipProvider } from "./components/ui/tooltip"
import { LanguageProvider } from "./context/language-provider"
import i18n from "./i18n/request"
import "./index.css"
import { setupAxiosInterceptors } from "./lib/api/axios-instance"
import { routeTree } from "./routeTree.gen"

// Setup axios interceptors with queryClient
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            refetchOnMount: true,
            // retry: import.meta.env.MODE === "development" ? 0 : 3,
            retry: false,
            gcTime: 1000 * 60 * 2,
        },
    },
})
setupAxiosInterceptors(queryClient)

const router = createRouter({
    routeTree,
    context: {
        queryClient,
    },
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
})

// Register the router instance for type safety
declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}

// Render the app
const rootElement = document.getElementById("root")!
if (!rootElement.innerHTML) {
    const root = createRoot(rootElement)
    root.render(
        // <StrictMode>
        <I18nextProvider i18n={i18n}>
            <Suspense fallback={<Loader />}>
                <TooltipProvider>
                    <QueryClientProvider client={queryClient}>
                        <LanguageProvider>
                            <RouterProvider router={router} />
                        </LanguageProvider>
                        <Toaster />
                    </QueryClientProvider>
                </TooltipProvider>
            </Suspense>
        </I18nextProvider>,
        // </StrictMode>,
    )
}
