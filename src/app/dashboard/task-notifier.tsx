'use client';

import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { complianceTasks } from './compliance/data';
import { AlertTriangle } from 'lucide-react';

export function TaskNotifier() {
  const { toast } = useToast();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    const checkStorage = () => {
      const storedSetting = localStorage.getItem('taskNotifications');
      setNotificationsEnabled(storedSetting !== 'false');
    };

    checkStorage();

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'taskNotifications') {
        checkStorage();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    if (!notificationsEnabled) {
      return;
    }

    const pendingTasks = complianceTasks.filter(
      (task) => task.status === 'Pending'
    );

    const toasts = pendingTasks.map((task, index) => {
      return setTimeout(() => {
        toast({
          title: (
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <span className="font-bold">Pending Task</span>
            </div>
          ),
          description: `${task.compliance} is due on ${task.dueDate}.`,
        });
      }, index * 1500); // Stagger notifications
    });

    // Clear timeouts when the component unmounts or when notifications are disabled
    return () => {
        toasts.forEach(clearTimeout);
    };
  }, [toast, notificationsEnabled]);

  return null;
}
