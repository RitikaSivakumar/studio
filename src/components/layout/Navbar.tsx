"use client";

import React from 'react';
import { useStore } from '@/lib/store';
import { useRouter, usePathname } from 'next/navigation';
import { Sparkles, LogOut, User, Bell, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

export default function Navbar() {
  const { user, setUser } = useStore();
  const router = useRouter();
  const pathname = usePathname();

  if (!user) return null;

  const handleLogout = () => {
    setUser(null);
    router.push('/');
  };

  const navLinks = {
    USER: [
      { name: 'Dashboard', path: '/dashboard/user' },
      { name: 'AI Sanctuary', path: '/dashboard/user/chat' },
      { name: 'Community', path: '/dashboard/user/community' },
    ],
    DOCTOR: [
      { name: 'Clinical Workspace', path: '/dashboard/doctor' },
    ],
    NGO: [
      { name: 'Global Insights', path: '/dashboard/ngo' },
    ],
  };

  return (
    <nav className="h-20 bg-background/50 backdrop-blur-xl border-b border-white/5 sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto px-8 h-full flex items-center justify-between">
        <div className="flex items-center gap-12">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => router.push(`/dashboard/${user.role.toLowerCase()}`)}
          >
            <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-all">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <span className="font-black text-2xl text-white font-headline tracking-tighter">Sugam</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-4">
            {navLinks[user.role].map((link) => (
              <Button
                key={link.path}
                variant="ghost"
                className={`text-sm rounded-2xl px-6 h-11 transition-all ${
                  pathname === link.path 
                    ? 'text-primary bg-primary/10 font-bold border border-primary/20' 
                    : 'text-muted-foreground hover:text-white hover:bg-white/5'
                }`}
                onClick={() => router.push(link.path)}
              >
                {link.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Button variant="ghost" size="icon" className="text-muted-foreground rounded-2xl h-11 w-11 hover:bg-white/5 hover:text-white transition-all">
            <Bell className="h-5 w-5" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-3 h-12 px-2 pr-4 rounded-2xl hover:bg-white/5 transition-all group">
                <Avatar className="h-9 w-9 border-2 border-primary/20 group-hover:border-primary/50 transition-all">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left hidden sm:block">
                  <p className="text-sm font-bold text-white leading-none">{user.name}</p>
                  <p className="text-[10px] text-muted-foreground font-bold tracking-widest uppercase mt-1">Portal</p>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-white transition-colors" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 glass-card border-white/10 p-2 rounded-2xl" align="end" sideOffset={12}>
              <DropdownMenuLabel className="p-4 pt-2">
                <div className="flex flex-col space-y-1">
                  <p className="text-base font-bold text-white">{user.name}</p>
                  <p className="text-xs text-muted-foreground font-medium">{user.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/5 mx-2" />
              <DropdownMenuItem 
                onClick={() => router.push(`/dashboard/${user.role.toLowerCase()}`)} 
                className="hover:bg-primary/10 rounded-xl p-3 cursor-pointer group focus:bg-primary/10"
              >
                <User className="mr-3 h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium">Account Overview</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5 mx-2" />
              <DropdownMenuItem 
                onClick={handleLogout} 
                className="text-destructive focus:text-destructive hover:bg-destructive/10 rounded-xl p-3 cursor-pointer group focus:bg-destructive/10"
              >
                <LogOut className="mr-3 h-5 w-5" />
                <span className="font-bold">End Session</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}