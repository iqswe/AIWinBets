import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { MatchCard } from "@/components/match-card";
import { StatsCard } from "@/components/stats-card";
import { FilterBar } from "@/components/filter-bar";
import { MatchCardSkeleton, StatsCardSkeleton } from "@/components/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Target, TrendingUp, Trophy, Zap, ArrowRight, Sparkles } from "lucide-react";
import type { MatchWithPrediction } from "@shared/schema";

export default function Home() {
  const [selectedLeague, setSelectedLeague] = useState("all");
  const [selectedDate, setSelectedDate] = useState("today");

  const { data: matches, isLoading } = useQuery<MatchWithPrediction[]>({
    queryKey: ["/api/matches", selectedLeague, selectedDate],
  });

  const { data: stats } = useQuery<{
    totalPredictions: number;
    accuracyRate: number;
    liveMatches: number;
    upcomingMatches: number;
  }>({
    queryKey: ["/api/stats"],
  });

  const filteredMatches = matches || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-chart-2/5 border-b">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">مدعوم بتقنية الذكاء الاصطناعي المتقدمة</span>
            </div>
            
            <h1 className="font-accent text-4xl md:text-6xl font-bold leading-tight">
              توقعات كرة القدم بالذكاء الاصطناعي
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              احصل على تحليلات دقيقة وتوقعات احترافية لمباريات كرة القدم من جميع الدوريات الكبرى
              مدعومة بالذكاء الاصطناعي
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Button size="lg" className="gap-2 font-accent" data-testid="button-view-predictions">
                <Target className="h-5 w-5" />
                شاهد التوقعات اليوم
              </Button>
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-how-it-works">
                كيف يعمل؟
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-12 border-b bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats ? (
              <>
                <StatsCard
                  title="التوقعات الكلية"
                  value={stats.totalPredictions}
                  icon={Target}
                  trend="up"
                  trendValue="+12%"
                />
                <StatsCard
                  title="معدل الدقة"
                  value={`${stats.accuracyRate}%`}
                  icon={TrendingUp}
                  trend="up"
                  trendValue="+5%"
                />
                <StatsCard
                  title="مباريات مباشرة"
                  value={stats.liveMatches}
                  icon={Zap}
                  description="جارية الآن"
                />
                <StatsCard
                  title="مباريات قادمة"
                  value={stats.upcomingMatches}
                  icon={Trophy}
                  description="خلال 48 ساعة"
                />
              </>
            ) : (
              <>
                <StatsCardSkeleton />
                <StatsCardSkeleton />
                <StatsCardSkeleton />
                <StatsCardSkeleton />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <FilterBar
        selectedLeague={selectedLeague}
        onLeagueChange={setSelectedLeague}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        matchCount={filteredMatches.length}
      />

      {/* Matches Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="font-accent text-3xl font-bold mb-2">مباريات اليوم</h2>
            <p className="text-muted-foreground">
              توقعات دقيقة مدعومة بالذكاء الاصطناعي لجميع المباريات
            </p>
          </div>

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
              <Trophy className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">لا توجد مباريات</h3>
              <p className="text-muted-foreground">
                لم نجد مباريات تطابق المعايير المحددة. جرب تغيير الفلاتر.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-chart-2/10 border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-accent text-3xl md:text-4xl font-bold">
              جاهز لاتخاذ قرارات ذكية؟
            </h2>
            <p className="text-lg text-muted-foreground">
              استفد من قوة الذكاء الاصطناعي للحصول على توقعات دقيقة وموثوقة
            </p>
            <Button size="lg" className="gap-2 font-accent" data-testid="button-get-started">
              <Sparkles className="h-5 w-5" />
              ابدأ الآن مجاناً
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
