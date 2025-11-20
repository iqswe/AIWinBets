import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Target, Home, TrendingUp, Trophy, BarChart3 } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { label: "الرئيسية", href: "/", icon: Home },
    { label: "التوقعات", href: "/predictions", icon: TrendingUp },
    { label: "المباريات المباشرة", href: "/live", icon: Target },
    { label: "الدوريات", href: "/leagues", icon: Trophy },
    { label: "الإحصائيات", href: "/stats", icon: BarChart3 },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 transition-colors" data-testid="link-home-logo">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                <Target className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-accent text-xl font-bold">
                Score<span className="text-primary">AI</span>
              </span>
            </a>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <a data-testid={`link-nav-${item.label}`}>
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      className="gap-2"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </a>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
