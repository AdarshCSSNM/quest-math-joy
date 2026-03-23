import { Link, useLocation } from "react-router-dom";
import { Brain, Zap, Trophy, Briefcase } from "lucide-react";

const navItems = [
  { to: "/", label: "Home", icon: Brain },
  { to: "/arithmetic", label: "Arithmetic", icon: Zap },
  { to: "/advanced", label: "Advanced", icon: Brain },
  { to: "/leaderboard", label: "Scores", icon: Trophy },
  { to: "/jobs", label: "Jobs", icon: Briefcase },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <Brain className="h-7 w-7" />
          <span className="hidden sm:inline">MathArena</span>
        </Link>
        <div className="flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === to
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden md:inline">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
