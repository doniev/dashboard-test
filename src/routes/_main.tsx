import { AppSidebar } from "@/components/sidebar/app-sidebar"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import type { DATE } from "@/lib/constants/date"
import type { SEARCH_PARAMS } from "@/lib/constants/search-params"
import { createFileRoute, Outlet } from "@tanstack/react-router"
import { Menu } from "lucide-react"

export const Route = createFileRoute("/_main")({
    component: RouteComponent,
    validateSearch: (params: {
        [DATE.FROM]?: string
        [DATE.TO]?: string
        [DATE.MONTH]?: number
        [DATE.YEAR]?: number
        [SEARCH_PARAMS.SEARCH]?: string
        [SEARCH_PARAMS.PAGE]?: number
        [SEARCH_PARAMS.PAGE_SIZE]?: number
    }) => params,
})

function RouteComponent() {
    return (
        <SidebarProvider defaultOpen={false}>
            <AppSidebar className="shadow" />
            <SidebarInset className="bg-primary-foreground overflow-auto">
                <SidebarTrigger
                    variant={"default"}
                    className="md:hidden fixed bottom-5 right-5 rounded-full w-10 h-9 z-50"
                >
                    <Menu className="text-white" />
                </SidebarTrigger>

                <div className="relative min-h-svh max-h-svh overflow-y-auto">
                    <Outlet />
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
