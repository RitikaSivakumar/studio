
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
  Sparkles,
  ChevronRight,
  Wind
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function AppSidebar() {
  const { user } = useStore();
  const router = useRouter();
  const pathname = usePathname();

  if (!user) return null;

  const userFeatures = [
    { title: 'Overview', icon: LayoutDashboard, link: '/dashboard/user' },
    { title: 'Self-Checks', icon: ClipboardCheck, link: '/dashboard/user/assessments' },
    { title: 'Relaxation Hub', icon: Wind, link: '/dashboard/user/relaxation' },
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
    <Sidebar className="border-r border-white/5 bg-black/40 backdrop-blur-3xl w-72">
      <SidebarHeader className="h-28 flex flex-col justify-center px-8">
        <div 
          className="flex items-center gap-4 cursor-pointer group" 
          onClick={() => router.push(`/dashboard/${user.role.toLowerCase()}`)}
        >
          <div className="p-3 bg-primary/20 rounded-2xl group-hover:bg-primary/30 transition-all border border-primary/20 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <div>
            <span className="font-black text-3xl text-white font-headline tracking-tighter block">Sugam</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-bold">Sanctuary</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-4">
            Navigation Hub
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {currentFeatures.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.link}
                    className={`h-14 rounded-2xl px-5 transition-all group/btn ${
                      pathname === item.link 
                        ? 'bg-primary text-white shadow-[0_0_30px_rgba(59,130,246,0.3)] border-none scale-[1.02]' 
                        : 'text-muted-foreground hover:bg-white/5 hover:text-white border border-transparent'
                    }`}
                  >
                    <a href={item.link} onClick={(e) => { e.preventDefault(); router.push(item.link); }}>
                      <item.icon className={`h-5 w-5 ${pathname === item.link ? 'text-white' : 'text-primary/70 group-hover/btn:text-primary transition-colors'}`} />
                      <span className="font-bold text-base flex-1">{item.title}</span>
                      {pathname === item.link && <ChevronRight className="h-4 w-4 opacity-50" />}
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-8">
          <SidebarGroupLabel className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-4">
            Security & Support
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              <SidebarMenuItem>
                <SidebarMenuButton className="h-14 rounded-2xl px-5 text-muted-foreground hover:bg-white/5 hover:text-white group/sub">
                  <ShieldCheck className="h-5 w-5 text-emerald-500/50 group-hover/sub:text-emerald-500 transition-colors" />
                  <span className="font-bold text-base">Privacy Center</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton className="h-14 rounded-2xl px-5 text-muted-foreground hover:bg-white/5 hover:text-white group/sub">
                  <Settings className="h-5 w-5 text-white/30 group-hover/sub:text-white transition-colors" />
                  <span className="font-bold text-base">Preferences</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-6">
        <div className="p-4 bg-white/5 rounded-[2rem] border border-white/5 flex items-center gap-4 group cursor-pointer hover:bg-white/10 transition-colors">
          <Avatar className="h-12 w-12 border-2 border-primary/20 group-hover:border-primary/50 transition-all">
            <AvatarFallback className="bg-primary/20 text-primary font-black text-lg">{user.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-black text-white truncate">{user.name}</p>
            <p className="text-[10px] text-primary font-bold truncate uppercase tracking-widest">{user.anonymous_id}</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
