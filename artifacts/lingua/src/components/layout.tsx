import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Book, Compass, Home, MessageCircle, Flame } from "lucide-react";
import { useGetDashboard } from "@workspace/api-client-react";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { data: dashboard } = useGetDashboard();

  const navItems = [
    { href: "/dashboard", label: "Home", icon: Home },
    { href: "/curriculum", label: "Curriculum", icon: Compass },
    { href: "/vocab", label: "Vocabulary", icon: Book },
    { href: "/practice", label: "Practice", icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      {/* Sidebar for desktop, bottom nav for mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border md:relative md:w-64 md:border-t-0 md:border-r md:flex-shrink-0">
        <div className="flex flex-row md:flex-col h-16 md:h-screen p-2 md:p-6 justify-around md:justify-start gap-2 md:gap-6">
          <div className="hidden md:flex items-center gap-2 px-2 mb-4">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-xl">
              L
            </div>
            <span className="font-serif font-semibold text-xl tracking-tight">Lingua</span>
          </div>

          <div className="flex md:flex-col flex-1 w-full md:w-auto justify-around md:justify-start gap-1">
            {navItems.map((item) => {
              const isActive = location === item.href || location.startsWith(item.href + "/");
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="flex-1 md:flex-none">
                  <div className={`flex flex-col md:flex-row items-center md:justify-start gap-1 md:gap-3 p-2 md:px-4 md:py-3 rounded-xl transition-all duration-200 cursor-pointer ${isActive ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                    <Icon size={20} className={isActive ? "text-primary-foreground" : ""} />
                    <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Streak indicator (Desktop only) */}
          <div className="hidden md:flex mt-auto p-4 rounded-xl bg-card border border-border items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
              <Flame size={20} />
            </div>
            <div>
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Streak</div>
              <div className="font-bold text-lg font-serif">{dashboard?.progress?.currentStreak || 0} days</div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 pb-20 md:pb-0 min-h-[100dvh] overflow-y-auto">
        <div className="max-w-5xl mx-auto p-6 md:p-12">
          {children}
        </div>
      </main>
    </div>
  );
}
