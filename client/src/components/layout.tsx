import React from "react";
import { useAuth } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Video, 
  FileText, 
  LogOut, 
  ShieldCheck,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const navItems = React.useMemo(() => {
    if (!user) return [];

    switch (user.role) {
      case "super_admin":
        return [
          { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
          { href: "/users", label: "Manage Users", icon: Users },
          { href: "/verify", label: "Verification", icon: ShieldCheck },
          { href: "/logs", label: "System Logs", icon: FileText },
        ];
      case "admin":
        return [
          { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
          { href: "/workers", label: "Workers", icon: Briefcase },
          { href: "/clients", label: "Clients", icon: Users },
          { href: "/video-access", label: "Video Access", icon: Video },
        ];
      case "client":
        return [
          { href: "/dashboard", label: "Browse", icon: Users },
          { href: "/my-bookings", label: "Bookings", icon: Briefcase },
          { href: "/interviews", label: "Interviews", icon: Video },
        ];
      case "worker":
        return [
          { href: "/dashboard", label: "My Profile", icon: Users },
          { href: "/uploads", label: "Documents", icon: FileText },
        ];
      default:
        return [];
    }
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <header className="border-b bg-card sticky top-0 z-50">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="font-display font-bold text-2xl text-primary flex items-center gap-2">
              <img src="/images/logo.png" alt="Logo" className="h-8 w-auto" onError={(e) => e.currentTarget.style.display = 'none'} />
              <span>24Hours Maid</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
              </Link>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="opacity-80">© 2024 24Hours Maid Services. All rights reserved.</p>
          </div>
        </footer>
      </div>
    );
  }

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b">
        <Link href="/" className="font-display font-bold text-2xl text-primary flex items-center gap-2">
          <span>24Hours Maid</span>
        </Link>
        <p className="text-xs text-muted-foreground mt-2 uppercase tracking-wider font-semibold">
          {user.role.replace('_', ' ')} Portal
        </p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md" 
                  : "text-muted-foreground hover:bg-accent/20 hover:text-foreground"
              )}>
                <item.icon className="w-5 h-5" />
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t">
        <Button 
          variant="outline" 
          className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={() => logout()}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-muted/20">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-card border-r shadow-sm fixed inset-y-0 z-40">
        <NavContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <NavContent />
        </SheetContent>
      </Sheet>

      <main className="flex-1 lg:ml-64 min-h-screen">
        <header className="bg-card border-b h-16 px-6 flex items-center justify-between sticky top-0 z-30 lg:hidden">
          <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(true)}>
            <Menu className="w-6 h-6" />
          </Button>
          <span className="font-display font-bold text-lg text-primary">24Hours Maid</span>
          <div className="w-6" /> {/* Spacer */}
        </header>
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
