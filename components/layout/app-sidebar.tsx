"use client"

import * as React from "react"
import Link from "next/link"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'
import { AnimatePresence, motion } from "motion/react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import {
  LayoutDashboardIcon,
  DollarSignIcon,
  ReceiptIcon,
  FolderIcon,
  CalculatorIcon,
  PieChartIcon,
  ClockIcon,
  CalendarIcon,
  CreditCardIcon,
  CheckCircleIcon,
  Settings2Icon,
  ChevronsUpDownIcon,
  ChevronRightIcon,
  Loader,
  Search
} from "lucide-react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const data = {
  user: {
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatars/user.jpg",
  },
  teams: [
    {
      name: "TaxFlow",
      plan: "Tax Year 2024",
    },
    {
      name: "Personal Taxes",
      plan: "Individual",
    },
    {
      name: "Business Taxes",
      plan: "Schedule C",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: (
        <LayoutDashboardIcon />
      ),
    },
    {
      title: "Income",
      url: "/dashboard/income",
      icon: (
        <DollarSignIcon />
      ),
    },
    {
      title: "Documents",
      url: "/dashboard/documents",
      icon: (
        <FolderIcon />
      ),
    },
    {
      title: "Reports",
      url: "/dashboard/reports",
      icon: (
        <PieChartIcon />
      ),
      items: [
        {
          title: "Tax Summary",
          url: "/dashboard/reports",
        },
        {
          title: "Year-over-Year",
          url: "/dashboard/reports",
        },
        {
          title: "Tax Breakdown",
          url: "/dashboard/reports",
        },
        {
          title: "Export Reports",
          url: "/dashboard/reports",
        },
      ],
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: (
        <Settings2Icon />
      ),
      items: [
        {
          title: "Filing Status",
          url: "/dashboard/settings",
        },
        {
          title: "Tax Profile",
          url: "/dashboard/settings",
        },
        {
          title: "Integrations",
          url: "/dashboard/settings",
        },
        {
          title: "Notifications",
          url: "/dashboard/settings",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Pending Filings",
      url: "/dashboard",
      icon: (
        <ClockIcon />
      ),
    },
    {
      name: "Upcoming Deadlines",
      url: "/dashboard",
      icon: (
        <CalendarIcon />
      ),
    },
    {
      name: "Payments Due",
      url: "/dashboard",
      icon: (
        <CreditCardIcon />
      ),
    },
    {
      name: "Completed Returns",
      url: "/dashboard",
      icon: (
        <CheckCircleIcon />
      ),
    },
  ],
}



export const AppSidebar = () => {
  const pathname = usePathname()

  // Helper function to check if a nav item is active
  const isItemActive = (url: string) => {
    if (url === "/dashboard") {
      return pathname === "/dashboard"
    }
    return pathname.startsWith(url)
  }

  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-2 h-12 px-2">
              <Loader className="p-2 rounded-lg border bg-primary text-primary-foreground size-10" />
              <h3 className="font-semibold tracking-tight text-lg">BluePrint.ai</h3>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>

      </SidebarHeader>
      <SidebarGroup className="py-2 border-b">
        <SidebarGroupContent className="relative">
          <Search
            size={16}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
          />

          <SidebarInput
            type="search"
            placeholder="Search..."
            className="pl-8"
          />
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Tax Planning</SidebarGroupLabel>
          <SidebarMenu>
            <AnimatePresence>
              {data.navMain.map((item) => {
                const isActive = isItemActive(item.url)
                const hasChildren = item.items && item.items.length > 0

                // If no children, render as simple button link
                if (!hasChildren) {
                  return (
                    <SidebarMenuItem key={item.title} className="relative">
                      {isActive && (
                        <motion.span
                          layoutId="sidebar-active"
                          className="absolute inset-0 bg-primary/10 border border-primary rounded-md z-10"
                        />
                      )}
                      <SidebarMenuButton
                        tooltip={item.title}
                        asChild
                        className="relative"
                      >
                        <Link href={item.url}>
                          {item.icon}
                          <span className={cn(isActive ? "font-semibold text-primary-foreground" : "")}>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                }

                // If has children, render as collapsible
                return (
                  <Collapsible
                    key={item.title}
                    asChild
                    defaultOpen={isActive}
                    className="group/collapsible"
                  >
                    <SidebarMenuItem className="relative">
                      {isActive && (
                        <motion.span
                          layoutId="sidebar-active"
                          className="absolute inset-0 bg-primary/10 border border-primary rounded-md z-10"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                        />
                      )}
                      <SidebarMenuButton
                        tooltip={item.title}
                        asChild
                        className="relative"
                      >
                        <CollapsibleTrigger>
                          {item.icon}
                          <span className={cn(isActive ? "font-semibold text-primary-foreground" : "")}>{item.title}</span>

                          <ChevronRightIcon className="ml-auto transition-transform duration-100 group-data-open/collapsible:rotate-90" />
                        </CollapsibleTrigger>
                      </SidebarMenuButton>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items?.map((subItem) => {
                            const isSubActive = pathname === subItem.url
                            return (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton
                                  asChild
                                  className={isSubActive ? 'bg-sidebar-accent/50 text-sidebar-accent-foreground font-medium' : ''}
                                >
                                  <Link href={subItem.url}>{subItem.title}</Link>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            )
                          })}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                )
              })}
            </AnimatePresence>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Quick Access</SidebarGroupLabel>
          <SidebarMenu>
            {data.projects.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton asChild>
                  <a href={item.url}>
                    {item.icon}
                    {item.name}
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground"
                >
                  <Avatar>
                    <AvatarImage
                      src={data.user.avatar}
                      alt={data.user.name}
                    />
                    <AvatarFallback className="rounded-lg">CN</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">
                      {data.user.name}
                    </span>
                    <span className="truncate text-xs">
                      {data.user.email}
                    </span>
                  </div>
                  <ChevronsUpDownIcon
                  />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <Item size="xs">
                      <ItemMedia>
                        <Avatar>
                          <AvatarImage
                            src={data.user.avatar}
                            alt={data.user.name}
                          />
                          <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle>{data.user.name}</ItemTitle>
                        <ItemDescription> {data.user.email}</ItemDescription>
                      </ItemContent>
                    </Item>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>Account</DropdownMenuItem>
                  <DropdownMenuItem>Billing</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>Log out</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
