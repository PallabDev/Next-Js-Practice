"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, LayoutDashboard, ClipboardList, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth-actions";

interface MobileSidebarProps {
  session: {
    user?: {
      name?: string | null;
      email?: string | null;
    } | null;
  };
}

export function MobileSidebar({ session }: MobileSidebarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const closeSidebar = () => setIsOpen(false);

  // Prevent background scrolling and close on Escape key press
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSidebar();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      {/* Sticky Mobile Header */}
      <header className="flex md:hidden items-center justify-between px-4 h-14 border-b border-border bg-white sticky top-0 z-30 w-full shrink-0">
        <Link href="/dashboard" className="flex items-center space-x-2 text-sm font-mono font-bold uppercase tracking-widest text-foreground">
          <span className="h-2.5 w-2.5 bg-foreground inline-block" />
          <span>Aura</span>
        </Link>
        
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center p-2 rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary/20 transition-all cursor-pointer"
          aria-label="Open navigation sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Slide-out Sidebar Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-200"
            onClick={closeSidebar}
          />

          {/* Drawer Panel */}
          <aside className="fixed inset-y-0 left-0 z-50 w-72 h-full border-r border-border bg-white flex flex-col shadow-2xl animate-in slide-in-from-left duration-250">
            {/* Drawer Header */}
            <div className="h-14 flex items-center justify-between px-6 border-b border-border">
              <Link href="/dashboard" onClick={closeSidebar} className="flex items-center space-x-2.5 text-sm font-mono font-bold uppercase tracking-widest text-foreground">
                <span className="h-3 w-3 bg-foreground inline-block" />
                <span>Aura System</span>
              </Link>
              <button
                onClick={closeSidebar}
                className="rounded-sm p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                aria-label="Close navigation sidebar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* User Info Card */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center space-x-2.5 bg-muted/40 p-2 rounded-sm">
                <div className="h-7 w-7 rounded-sm bg-foreground text-background flex items-center justify-center font-bold text-xs shrink-0">
                  {session.user?.name ? session.user.name[0].toUpperCase() : "U"}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono font-bold truncate text-foreground leading-tight">{session.user?.name}</p>
                  <p className="text-[10px] font-mono text-muted-foreground truncate mt-0.5">{session.user?.email}</p>
                </div>
              </div>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 p-3 space-y-1">
              <Link
                href="/dashboard"
                onClick={closeSidebar}
                className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider rounded-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span>Overview</span>
              </Link>
              
              <Link
                href="/todos"
                onClick={closeSidebar}
                className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider rounded-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
              >
                <ClipboardList className="h-3.5 w-3.5" />
                <span>Task Board</span>
              </Link>

              <Link
                href="/todos/client-search"
                onClick={closeSidebar}
                className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider rounded-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Instant Search</span>
              </Link>
            </nav>

            {/* Sign Out Section */}
            <div className="p-4 border-t border-border">
              <form action={logoutAction} onSubmit={closeSidebar}>
                <Button variant="outline" size="sm" className="w-full text-xs font-mono uppercase tracking-wider justify-center h-8" type="submit">
                  Sign Out Account
                </Button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
