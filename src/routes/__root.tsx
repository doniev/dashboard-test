import { ModalProvider } from "@/providers/modal-provider"
import { createRootRoute, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"

const RootLayout = () => (
    <>
        <ModalProvider>
            <Outlet />
            <TanStackRouterDevtools />
        </ModalProvider>
    </>
)

export const Route = createRootRoute({ component: RootLayout })
