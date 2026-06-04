import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/actions/auth-actions";
import { LayoutDashboard, ClipboardList, Search, Bell } from "lucide-react";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Desktop Sidebar (Flush against the left edge, full height) */}
      <aside className="hidden md:flex flex-col w-60 h-screen border-r border-border bg-white sticky top-0 shrink-0 select-none">
        {/* Brand / Logo */}
        <div className="h-14 flex items-center px-6 border-b border-border">
          <Link href="/dashboard" className="flex items-center space-x-2.5 text-sm font-mono font-bold uppercase tracking-widest text-foreground">
            <span className="h-3 w-3 bg-foreground inline-block" />
            <span>Aura System</span>
          </Link>
        </div>

        {/* User Info Card */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-2.5 bg-muted/40 p-2 border border-border/40 rounded-sm">
            <div className="h-7 w-7 rounded-sm bg-foreground text-background flex items-center justify-center font-bold text-xs">
              {session.user?.name ? session.user.name[0].toUpperCase() : "U"}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-mono font-bold truncate text-foreground leading-tight">{session.user?.name}</p>
              <p className="text-[10px] font-mono text-muted-foreground truncate mt-0.5">{session.user?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 p-3 space-y-1">
          <Link
            href="/dashboard"
            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider rounded-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Overview</span>
          </Link>
          
          <Link
            href="/todos"
            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider rounded-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
          >
            <ClipboardList className="h-3.5 w-3.5" />
            <span>Task Board</span>
          </Link>

          <Link
            href="/todos/client-search"
            className="flex items-center space-x-2.5 px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider rounded-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Instant Search</span>
          </Link>
        </nav>

        {/* Sign Out Section */}
        <div className="p-4 border-t border-border">
          <form action={logoutAction}>
            <Button variant="outline" size="sm" className="w-full text-xs font-mono uppercase tracking-wider justify-center h-8" type="submit">
              Sign Out Account
            </Button>
          </form>
        </div>
      </aside>

      {/* Mobile Topbar (Sticky, hidden on desktop) */}
      <header className="flex md:hidden items-center justify-between px-4 h-14 border-b border-border bg-white sticky top-0 z-30">
        <Link href="/dashboard" className="flex items-center space-x-2 text-sm font-mono font-bold uppercase tracking-widest text-foreground">
          <span className="h-2.5 w-2.5 bg-foreground inline-block" />
          <span>Aura</span>
        </Link>
        
        <div className="flex items-center space-x-3">
          <nav className="flex items-center space-x-3 text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground mr-1">
            <Link href="/dashboard" className="hover:text-foreground">Overview</Link>
            <Link href="/todos" className="hover:text-foreground">Tasks</Link>
            <Link href="/todos/client-search" className="hover:text-foreground">Search</Link>
          </nav>
          <form action={logoutAction}>
            <button type="submit" className="text-[10px] font-mono font-bold text-muted-foreground border border-border rounded-sm px-2 py-0.5 hover:bg-secondary transition-all uppercase">
              Out
            </button>
          </form>
        </div>
      </header>

      {/* Main content pane */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Workspace Toolbar (Desktop only) */}
        <header className="hidden md:flex h-14 border-b border-border bg-white items-center justify-between px-8 sticky top-0 z-20">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-medium">
            Workspace: <span className="font-bold text-foreground">Personal Todo Board</span>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer">
              <Bell className="h-3.5 w-3.5" />
            </button>
            <div className="h-4 w-[1px] bg-border" />
            <div className="flex items-center space-x-2.5">
              <div className="h-6 w-6 rounded-sm bg-foreground text-background flex items-center justify-center text-[10px] font-mono font-bold">
                {session.user?.name ? session.user.name[0].toUpperCase() : "U"}
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-foreground font-bold">{session.user?.name}</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Container */}
        <main className="flex-1 p-6 md:p-8 max-w-4xl w-full mx-auto animate-in fade-in duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}
