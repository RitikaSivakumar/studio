"use client";

import React from 'react';
import { useStore } from '@/lib/store';
import { useRouter, usePathname } from 'next/navigation';
import { Sparkles, LogOut, User, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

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
      { name: 'AI Chat', path: '/dashboard/user/chat' },
      { name: 'Community', path: '/dashboard/user/community' },
    ],
    DOCTOR: [
      { name: 'Dashboard', path: '/dashboard/doctor' },
    ],
    NGO: [
      { name: 'Analytics', path: '/dashboard/ngo' },
    ],
  };

  return (
    <nav className="border-b bg-card/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push(`/dashboard/${user.role.toLowerCase()}`)}>
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl text-primary font-headline">Sugam</span>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            {navLinks[user.role].map((link) => (
              <Button
                key={link.path}
                variant="ghost"
                className={`text-sm rounded-full ${pathname === link.path ? 'text-primary bg-primary/10 font-semibold' : 'text-muted-foreground'}`}
                onClick={() => router.push(link.path)}
              >
                {link.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-muted-foreground rounded-full">
            <Bell className="h-5 w-5" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10 border border-primary/20">
                  <AvatarFallback className="bg-primary/20 text-primary">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-card border-border" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push(`/dashboard/${user.role.toLowerCase()}`)} className="hover:bg-primary/10 cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Portal Home</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive hover:bg-destructive/10 cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}