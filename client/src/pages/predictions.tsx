import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { MatchCard } from "@/components/match-card";
import { FilterBar } from "@/components/filter-bar";
import { MatchCardSkeleton } from "@/components/loading-skeleton";
import { Brain, Sparkles } from "lucide-react";
import type { MatchWithPrediction } from "@shared/schema";

export default function Predictions() {
  const [selectedLeague, setSelectedLeague] = useState("all");
  const [selectedDate, setSelectedDate] = useState("all");

  const { data: matches, isLoading } = useQuery<MatchWithPrediction[]>({
    queryKey: ["/api/predictions", selectedLeague, selectedDate],
  });

  const filteredMatches = matches?.filter(m => m.prediction) || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-chart-2/10 border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">مدعوم بـ GPT-5</span>
            </div>
            <h1 className="font-accent text-4xl md:text-5xl font-bold mb-4 flex items-center gap-3">
              <Brain className="h-10 w-10 text-primary" />
              توقعات الذكاء الاصطناعي
            </h1>
            <p className="text-lg text-muted-foreground">
              تحليلات متقدمة واحتماليات دقيقة لجميع المباريات القادمة باستخدام الذكاء الاصطناعي
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar
        selectedLeague={selectedLeague}
        onLeagueChange={setSelectedLeague}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        matchCount={filteredMatches.length}
      />

      {/* Predictions Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <MatchCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Brain className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">لا توجد توقعات</h3>
              <p className="text-muted-foreground">
                لم نجد توقعات تطابق المعايير المحددة. جرب تغيير الفلاتر.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
