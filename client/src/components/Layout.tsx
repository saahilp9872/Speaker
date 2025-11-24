import { Link, useLocation } from "wouter";
import { Home, Mic, FileText, User, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Mic, label: "Record", href: "/record" },
    { icon: Clock, label: "History", href: "/history" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-background flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-white relative shadow-2xl overflow-hidden flex flex-col">
        <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
          {children}
        </main>

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-xl border-t border-gray-100 z-50">
          <nav className="flex justify-around items-center">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <a 
                    data-testid={`nav-${item.label.toLowerCase()}`}
                    className={cn(
                      "flex flex-col items-center gap-1 transition-all duration-300",
                      isActive ? "text-primary transform scale-105" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-full transition-colors",
                      isActive ? "bg-blue-50" : "bg-transparent"
                    )}>
                      <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span className="text-[10px] font-medium">{item.label}</span>
                  </a>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}