import { ChartPie } from "lucide-react"

import IconArrow from "@/assets/icons/arrow"
import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils/shadcn"
import { Link, linkOptions } from "@tanstack/react-router"
import { useTranslation } from "react-i18next"
import { Button } from "../ui/button"

export function NavMain() {
    const { t } = useTranslation()
    const { open, setOpen, setOpenMobile } = useSidebar()
    const links = [
        linkOptions({
            to: "/",
            icon: <ChartPie />,
            enabled: true,
            title: "Dashboard",
        }),
    ]

    return (
        <SidebarGroup>
            <SidebarMenu className="relative">
                <Link
                    to="/"
                    className="rounded-lg mb-8"
                    onClick={() => {
                        setOpenMobile(false)
                    }}
                >
                    <SidebarMenuItem>
                        <div
                            className="flex flex-col"
                            onClick={() => setOpen(!open)}
                        >
                            <SidebarMenuButton className="text-3xl text-primary font-extrabold gap-0 justify-center">
                                K<span>amelon</span>
                            </SidebarMenuButton>
                            <Button
                                className={cn(
                                    "hover:bg-white bg-transparent shadow-none",
                                    !open ?
                                        "flex justify-center"
                                    :   "justify-end",
                                )}
                                icon={
                                    <IconArrow
                                        className={cn(
                                            !open ? "rotate-0" : "rotate-180",
                                        )}
                                    />
                                }
                            />
                        </div>
                    </SidebarMenuItem>
                </Link>
                {links.map(
                    ({ enabled, title, ...item }) =>
                        enabled && (
                            <Link
                                {...item}
                                key={item.to}
                                activeProps={{
                                    className:
                                        "[&_button]:bg-primary hover:[&_button]:bg-primary hover:[&_button]:text-primary-foreground text-primary-foreground",
                                }}
                                className="rounded-lg"
                                onClick={() => {
                                    setOpenMobile(false)
                                }}
                            >
                                <SidebarMenuItem>
                                    <SidebarMenuButton tooltip={t(title)}>
                                        {item.icon}
                                        <span>Dashboard</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </Link>
                        ),
                )}
            </SidebarMenu>
        </SidebarGroup>
    )
}
