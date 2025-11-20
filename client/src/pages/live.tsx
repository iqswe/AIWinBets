import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { MatchCard } from "@/components/match-card";
import { MatchCardSkeleton } from "@/components/loading-skeleton";
import { Badge } from "@/components/ui/badge";
import { Radio } from "lucide-react";
import type { MatchWithPrediction } from "@shared/schema";

export default function Live() {
  const { data: matches, isLoading } = useQuery<MatchWithPrediction[]>({
    queryKey: ["/api/matches/live"],
    refetchInterval: 10000, // Refetch every 10 seconds
  });

  const liveMatches = matches?.filter(m => m.status === "live") || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-destructive/10 via-background to-primary/5 border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 mb-4 animate-pulse">
              <Radio className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium text-destructive">مباشر الآن</span>
            </div>
            <h1 className="font-accent text-4xl md:text-5xl font-bold mb-4">
              المباريات المباشرة
            </h1>
            <p className="text-lg text-muted-foreground">
              تابع جميع المباريات الجارية حالياً مع تحديثات لحظية
            </p>
          </div>
        </div>
      </div>

      {/* Live Matches */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-accent text-2xl font-semibold">
              المباريات الجارية الآن
            </h2>
            <Badge variant="secondary" data-testid="badge-live-count">
              {liveMatches.length} مباراة
            </Badge>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <MatchCardSkeleton key={i} />
              ))}
            </div>
          ) : liveMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Radio className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">لا توجد مباريات مباشرة</h3>
              <p className="text-muted-foreground">
                لا توجد مباريات جارية في الوقت الحالي. تحقق مرة أخرى لاحقاً.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
