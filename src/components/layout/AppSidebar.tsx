
'use client';

import * as React from 'react';
import { 
  ClipboardCheck, 
  MessageCircle, 
  BookHeart, 
  Users, 
  LayoutDashboard,
  Stethoscope,
  Globe,
  Baby,
  Calendar,
  Settings,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import { useStore } from '@/lib/store';
import { useRouter, usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function AppSidebar() {
  const { user } = useStore();
  const router = useRouter();
  const pathname = usePathname();

  if (!user) return null;

  const userFeatures = [
    { title: 'Overview', icon: LayoutDashboard, link: '/dashboard/user' },
    { title: 'Self-Checks', icon: ClipboardCheck, link: '/dashboard/user/assessments' },
    { title: 'Sugam AI', icon: MessageCircle, link: '/dashboard/user/chat' },
    { title: 'Diary', icon: BookHeart, link: '/dashboard/user/diary' },
    { title: 'Community', icon: Users, link: '/dashboard/user/community' },
    { title: 'Maternal Care', icon: Baby, link: '/dashboard/user/maternal' },
    { title: 'Doctors', icon: Stethoscope, link: '/dashboard/user/doctors' },
  ];

  const doctorFeatures = [
    { title: 'Workspace', icon: LayoutDashboard, link: '/dashboard/doctor' },
    { title: 'Patient Records', icon: Users, link: '/dashboard/doctor' },
    { title: 'Schedule', icon: Calendar, link: '/dashboard/doctor' },
  ];

  const ngoFeatures = [
    { title: 'Global Insights', icon: Globe, link: '/dashboard/ngo' },
    { title: 'Impact Stats', icon: ShieldCheck, link: '/dashboard/ngo' },
  ];

  const currentFeatures = user.role === 'USER' ? userFeatures : user.role === 'DOCTOR' ? doctorFeatures : ngoFeatures;

  return (
    <Sidebar className="border-r border-white/5 bg-slate-950/50 backdrop-blur-xl">
      <SidebarHeader className="h-20 flex items-center px-6 border-b border-white/5">
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => router.push(`/dashboard/${user.role.toLowerCase()}`)}
        >
          <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-all">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <span className="font-black text-2xl text-white font-headline tracking-tighter">Sugam</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground/50 mb-2">
            Sanctuary Features
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-3 gap-1">
              {currentFeatures.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.link}
                    className={`h-12 rounded-xl px-4 transition-all ${
                      pathname === item.link 
                        ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                        : 'text-muted-foreground hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <a href={item.link} onClick={(e) => { e.preventDefault(); router.push(item.link); }}>
                      <item.icon className="h-5 w-5" />
                      <span className="font-bold">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="px-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground/50 mb-2">
            Support
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-3">
              <SidebarMenuItem>
                <SidebarMenuButton className="h-12 rounded-xl px-4 text-muted-foreground hover:bg-white/5 hover:text-white">
                  <Settings className="h-5 w-5" />
                  <span className="font-bold">Preferences</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton className="h-12 rounded-xl px-4 text-muted-foreground hover:bg-white/5 hover:text-white">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="font-bold">Privacy Center</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5">
          <Avatar className="h-10 w-10 border border-primary/20">
            <AvatarFallback className="bg-primary/10 text-primary font-bold">{user.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold text-white truncate">{user.name}</p>
            <p className="text-[10px] text-muted-foreground font-medium truncate uppercase tracking-tighter">{user.anonymous_id}</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
