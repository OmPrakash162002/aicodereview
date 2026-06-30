"use client";
import { BookOpen, Settings, Moon, Sun, LogOut } from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import Logout from "@/module/auth/components/logout";
import { url } from "inspector";
import { title } from "process";
import { TooltipProvider } from "@/components/ui/tooltip";

const GithubIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export const AppSidebar = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  useEffect(() => setMounted(true), []);

  const navigationItems = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      title: "Repository",
      url: "/dashboard/repository",
      icon: <GithubIcon />,
    },
    {
      title: "Reviews",
      url: "/dashboard/reviews",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      title: "Subscription",
      url: "/dashboard/subscription",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  const isActive = (url: string) => {
    return pathname === url || pathname.startsWith(url + "/dashboard");
  };

  if (!mounted || !session) {
    return null;
  }

  const user = session.user;
  const userName = user.name || "GUEST";
  const userEmail = user.email || "";
  const userInitials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <TooltipProvider>
      <Sidebar>
        <SidebarHeader className="border-b">
          <div className="flex flex-col gap-4 px-2 py-6">
            <div className="flex items-center gap-4 px-3 py-4 rounded-lg bg-sidebar-accent/50 hover:bg-sidebar-accent/70 transition-colors">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-primary-foreground flex-shrink-0">
                <GithubIcon />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-sidebar-foreground tracking-wide">
                  Connected Account
                </p>
                <p className="text-sm font-medium text-sidebar-foreground/90">
                  {userName}
                </p>
              </div>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent className="px-3 py-6 flex-col gap-1">
          <div className="mb-2">
            <p className="text-xs font-semibold text-sidebar-foreground tracking-widest px-3 mb-3 uppercase">
              Menu
            </p>
          </div>
          <SidebarMenu className="gap-2">
            {navigationItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  className={`h-11 px-4 rounded-lg transition-all duration-200 ${
                    isActive(item.url)
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                      : "hover:bg-sidebar-accent/60 text-sidebar-foreground"
                  }`}
                >
                  <Link href={item.url} className="flex items-center gap-3">
                    {item.icon}
                    <span className="text-sm font-medium">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="border-t">
          <div className="flex flex-col gap-2 px-2 py-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-4 px-3 py-4 rounded-lg bg-sidebar-accent/50 hover:bg-sidebar-accent/70 transition-colors w-full text-left"
                >
                  <Avatar className="w-10 h-10 flex-shrink-0">
                    <AvatarImage src={user.image || ""} alt={userName} />
                    <AvatarFallback>{userInitials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-sidebar-foreground truncate">
                      {userName}
                    </p>
                    <p className="text-xs text-sidebar-foreground/70 truncate">
                      {userEmail}
                    </p>
                  </div>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                side="top"
                sideOffset={8}
                className="w-56"
              >
                {/* Dark Mode Toggle */}
                <DropdownMenuItem
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  {theme === "dark" ? (
                    <Sun className="w-4 h-4" />
                  ) : (
                    <Moon className="w-4 h-4" />
                  )}
                  <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
                </DropdownMenuItem>

                {/* Sign Out */}
                <DropdownMenuItem asChild>
                  <Logout className="flex items-center gap-2 w-full cursor-pointer">
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </Logout>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </SidebarFooter>
      </Sidebar>
    </TooltipProvider>
  );
};
