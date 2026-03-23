import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { jobListings, type JobListing } from "@/lib/jobListings";
import { Briefcase, MapPin, ExternalLink } from "lucide-react";

const filters = ["all", "internship", "pre-placement", "full-time"] as const;

const typeBadge: Record<JobListing["type"], string> = {
  internship: "bg-secondary text-secondary-foreground",
  "pre-placement": "bg-accent text-accent-foreground",
  "full-time": "bg-primary text-primary-foreground",
};

export default function JobListings() {
  const [filter, setFilter] = useState<string>("all");
  const filtered = filter === "all" ? jobListings : jobListings.filter((j) => j.type === filter);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="text-center">
          <Briefcase className="mx-auto mb-3 h-10 w-10 text-destructive" />
          <h1 className="text-3xl font-bold">Job Board</h1>
          <p className="text-muted-foreground">Internships, PPOs & full-time opportunities</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" className="capitalize"
              onClick={() => setFilter(f)}>
              {f === "pre-placement" ? "Pre-Placement" : f}
            </Button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((job) => (
            <Card key={job.id} className="group transition-all hover:shadow-md">
              <CardContent className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <Badge className={typeBadge[job.type]}>{job.type === "pre-placement" ? "PPO" : job.type}</Badge>
                  </div>
                  <p className="font-medium text-primary">{job.company}</p>
                  <p className="text-sm text-muted-foreground">{job.description}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {job.location}
                  </div>
                </div>
                <Button variant="outline" size="sm" className="shrink-0 gap-1" asChild>
                  <a href={job.link} target="_blank" rel="noopener noreferrer">
                    Apply <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
