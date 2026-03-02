'use client';

import { usePathname } from 'next/navigation';
import { BrainCircuit, CalendarCheck, LayoutDashboard, MessageSquare, Package, GitMerge } from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/compliance', icon: CalendarCheck, label: 'Compliance' },
  { href: '/dashboard/products', icon: Package, label: 'Products' },
  { href: '/dashboard/roadmap', icon: GitMerge, label: 'Roadmap' },
  { href: '/dashboard/ai-insights', icon: BrainCircuit, label: 'AI Insights' },
  { href: '/dashboard/chatbot', icon: MessageSquare, label: 'Chatbot' },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <a href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
