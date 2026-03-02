import DashboardNav from '@/components/dashboard-nav';
import UserNav from '@/components/user-nav';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { TaskNotifier } from './task-notifier';
import { ThemeToggle } from '@/components/theme-toggle';

function Logo() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        d="M14 2.33331C7.54817 2.33331 2.33334 7.54815 2.33334 14C2.33334 20.4518 7.54817 25.6666 14 25.6666C18.4234 25.6666 22.2133 23.3218 24.2384 19.8333"
        stroke="hsl(var(--primary))"
        strokeWidth="4"
      />
      <path
        d="M14 11.6667C16.3012 11.6667 18.1667 9.80118 18.1667 7.5C18.1667 5.19881 16.3012 3.33331 14 3.33331C11.6988 3.33331 9.83334 5.19881 9.83334 7.5C9.83334 9.80118 11.6988 11.6667 14 11.6667Z"
        fill="hsl(var(--primary))"
      />
      <path
        d="M21.5833 21.5833C21.5833 17.3917 18.1917 14 14 14C9.80834 14 6.41667 17.3917 6.41667 21.5833"
        fill="hsl(var(--primary))"
      />
    </svg>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-4">
          <a href="/dashboard" className="flex items-center gap-2 text-foreground">
            <Logo />
            <span className="text-lg font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
              freshLabs
            </span>
          </a>
        </SidebarHeader>
        <SidebarContent>
          <DashboardNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-card px-4 sm:justify-end sm:px-6">
          <SidebarTrigger className="sm:hidden" />
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <UserNav />
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6 h-[calc(100vh-3.5rem)]">
          {children}
        </main>
      </SidebarInset>
      <Toaster />
      <TaskNotifier />
    </SidebarProvider>
  );
}
