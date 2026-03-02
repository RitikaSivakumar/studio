'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function UserNav() {
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [role, setRole] = useState('CEO');

  useEffect(() => {
    const storedSetting = localStorage.getItem('taskNotifications');
    if (storedSetting !== null) {
      setNotificationsEnabled(storedSetting === 'true');
    }
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setRole(storedRole);
    }
  }, []);

  const handleNotificationToggle = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    localStorage.setItem('taskNotifications', String(enabled));
    // Manually dispatch storage event so other components in the same tab can listen
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'taskNotifications',
      newValue: String(enabled),
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/login');
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-9 w-9">
            {userAvatar && (
              <AvatarImage
                src={userAvatar.imageUrl}
                alt="User avatar"
                data-ai-hint={userAvatar.imageHint}
              />
            )}
            <AvatarFallback>{role.slice(0,2).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{role}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {role.toLowerCase()}@freshlabs.app
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
            <div className='flex items-center justify-between w-full'>
                <Label htmlFor="notification-switch" className="font-normal">Task Notifications</Label>
                <Switch
                    id="notification-switch"
                    checked={notificationsEnabled}
                    onCheckedChange={handleNotificationToggle}
                />
            </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
