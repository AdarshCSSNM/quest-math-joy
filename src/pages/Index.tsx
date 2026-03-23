import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Brain, Trophy, Briefcase, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Arithmetic Speed",
    desc: "Race against the clock with rapid-fire arithmetic challenges.",
    to: "/arithmetic",
    color: "text-accent",
  },
  {
    icon: Brain,
    title: "Advanced Math",
    desc: "Tackle matrices, probability, statistics & combinatorics.",
    to: "/advanced",
    color: "text-primary",
  },
  {
    icon: Trophy,
    title: "Leaderboard",
    desc: "Track your personal bests and climb the local rankings.",
    to: "/leaderboard",
    color: "text-secondary",
  },
  {
    icon: Briefcase,
    title: "Job Board",
    desc: "Explore internships and placement opportunities.",
    to: "/jobs",
    color: "text-destructive",
  },
];

export default function Index() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
          <Zap className="h-3.5 w-3.5 text-accent" /> College-level timed challenges
        </div>
        <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-7xl">
          Sharpen Your
          <br />
          <span className="text-primary">Math Skills</span>
        </h1>
        <p className="mb-8 max-w-lg text-lg text-muted-foreground">
          Timed drills for arithmetic speed and advanced topics — matrices, probability, 
          combinatorics, and more. No sign-up needed.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" className="gap-2 text-base" asChild>
            <Link to="/arithmetic">
              Start Playing <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="text-base" asChild>
            <Link to="/advanced">Advanced Challenges</Link>
          </Button>
        </div>
      </section>

      {/* Feature cards */}
      <section className="container mx-auto grid gap-4 px-4 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, desc, to, color }) => (
          <Link key={to} to={to}>
            <Card className="group h-full transition-all hover:shadow-lg hover:-translate-y-1">
              <CardContent className="flex flex-col gap-3 p-6">
                <Icon className={`h-8 w-8 ${color}`} />
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
                <span className="mt-auto flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Open <ArrowRight className="h-3 w-3" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
