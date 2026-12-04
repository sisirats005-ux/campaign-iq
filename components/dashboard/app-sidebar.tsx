'use client'

import {
  BotIcon,
  CheckCheckIcon,
  LayoutDashboardIcon,
  LifeBuoyIcon,
  MegaphoneIcon,
  SettingsIcon,
  SparklesIcon,
  TrendingUpIcon,
  UsersIcon,
  WaypointsIcon,
  ZapIcon,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { useApprovals } from '@/lib/hooks'

const mainNav = [
  { title: 'Overview', href: '/dashboard', icon: LayoutDashboardIcon },
  { title: 'Campaigns', href: '/dashboard/campaigns', icon: MegaphoneIcon },
  { title: 'Customers', href: '/dashboard/customers', icon: UsersIcon },
  { title: 'Segments', href: '/dashboard/segments', icon: WaypointsIcon },
  { title: 'Analytics', href: '/dashboard/analytics', icon: TrendingUpIcon },
]

const aiNav = [
  { title: 'AI Copilot', href: '/dashboard/ai-copilot', icon: BotIcon, badge: 'New' },
  { title: 'Approvals', href: '/dashboard/approvals', icon: CheckCheckIcon },
  { title: 'Automations', href: '/dashboard/automation', icon: ZapIcon },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { data: approvals } = useApprovals()
  const pendingApprovals = approvals?.filter((a) => a.status === 'pending').length ?? 0
  const badgeFor = (href: string, badge?: string) =>
    href === '/dashboard/approvals' ? (pendingApprovals > 0 ? String(pendingApprovals) : undefined) : badge

  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === href : pathname.startsWith(href)

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2.5 px-2 py-1.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <SparklesIcon className="size-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-semibold tracking-tight">CampaignIQ</span>
            <span className="text-xs text-muted-foreground">AI Engagement</span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={isActive(item.href)}
                    tooltip={item.title}
                    render={
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    }
                  />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Intelligence</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {aiNav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={isActive(item.href)}
                    tooltip={item.title}
                    render={
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    }
                  />
                  {badgeFor(item.href, item.badge) ? (
                    <SidebarMenuBadge>{badgeFor(item.href, item.badge)}</SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={isActive('/dashboard/settings')}
              render={
                <Link href="/dashboard/settings">
                  <SettingsIcon />
                  <span>Settings</span>
                </Link>
              }
            />
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={
                <a href="mailto:support@campaigniq.app">
                  <LifeBuoyIcon />
                  <span>Support</span>
                </a>
              }
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
