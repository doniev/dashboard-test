import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarRail,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils/shadcn"
import * as React from "react"
import { NavMain } from "./nav-main"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    // `useSidebar` ichida `open` va `setOpen` mavjud
    // const { open } = useSidebar()

    return (
        <Sidebar
            collapsible="icon"
            className={cn("relative justify-between h-full")}
            style={{ zIndex: 50 }}
            {...props}
        >
            <SidebarContent>
                <NavMain />
            </SidebarContent>

            <SidebarFooter></SidebarFooter>

            <SidebarRail />
        </Sidebar>
    )
}
