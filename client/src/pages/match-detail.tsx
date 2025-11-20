import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Navbar } from "@/components/navbar";
import { PredictionDetail } from "@/components/prediction-detail";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, ArrowLeft, TrendingUp, BarChart3 } from "lucide-react";
import type { MatchWithPrediction, TeamStats } from "@shared/schema";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

export default function MatchDetail() {
  const [, params] = useRoute("/match/:id");
  const matchId = params?.id;

  const { data: match, isLoading } = useQuery<MatchWithPrediction>({
    queryKey: ["/api/matches", matchId],
    enabled: !!matchId,
  });

  const { data: homeStats } = useQuery<TeamStats>({
    queryKey: ["/api/teams/stats", match?.homeTeam],
    enabled: !!match?.homeTeam,
  });

  const { data: awayStats } = useQuery<TeamStats>({
    queryKey: ["/api/teams/stats", match?.awayTeam],
    enabled: !!match?.awayTeam,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-12 w-64 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-64" />
              <Skeleton className="h-96" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-48" />
              <Skeleton className="h-48" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">المباراة غير موجودة</h2>
          <Button onClick={() => window.history.back()}>
            <ArrowLeft className="ml-2 h-4 w-4" />
            العودة
          </Button>
        </div>
      </div>
    );
  }

  const isLive = match.status === "live";
  const isFinished = match.status === "finished";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => window.history.back()}
          className="mb-6"
          data-testid="button-back"
        >
          <ArrowLeft className="ml-2 h-4 w-4" />
          العودة
        </Button>

        {/* Match Header */}
        <Card className="p-6 md:p-8 mb-6">
          <div className="space-y-6">
            {/* League Info */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                {match.leagueLogo && (
                  <img src={match.leagueLogo} alt={match.league} className="h-8 w-8" />
                )}
                <div>
                  <h3 className="font-semibold">{match.league}</h3>
                  <p className="text-sm text-muted-foreground">{match.leagueCountry}</p>
                </div>
              </div>
              {isLive && (
                <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                  مباشر الآن
                </Badge>
              )}
              {isFinished && <Badge variant="secondary">انتهت</Badge>}
            </div>

            {/* Teams */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Home Team */}
              <div className="flex flex-col items-center text-center space-y-3">
                {match.homeTeamLogo ? (
                  <img
                    src={match.homeTeamLogo}
                    alt={match.homeTeam || "Home Team"}
                    className="h-24 w-24 object-contain"
                  />
                ) : (
                  <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center text-2xl font-bold">
                    {match.homeTeam?.substring(0, 2).toUpperCase() || "HT"}
                  </div>
                )}
                <h2 className="font-accent text-2xl font-bold">{match.homeTeam || "Home Team"}</h2>
              </div>

              {/* Score / VS */}
              <div className="text-center">
                {(isLive || isFinished) && match.homeScore !== null && match.awayScore !== null ? (
                  <div className="space-y-2">
                    <div className="text-5xl md:text-6xl font-bold font-accent">
                      {match.homeScore} - {match.awayScore}
                    </div>
                    {isLive && (
                      <p className="text-sm text-muted-foreground">الدقيقة 67'</p>
                    )}
                  </div>
                ) : (
                  <div className="text-4xl font-bold text-muted-foreground">VS</div>
                )}
              </div>

              {/* Away Team */}
              <div className="flex flex-col items-center text-center space-y-3">
                {match.awayTeamLogo ? (
                  <img
                    src={match.awayTeamLogo}
                    alt={match.awayTeam || "Away Team"}
                    className="h-24 w-24 object-contain"
                  />
                ) : (
                  <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center text-2xl font-bold">
                    {match.awayTeam?.substring(0, 2).toUpperCase() || "AT"}
                  </div>
                )}
                <h2 className="font-accent text-2xl font-bold">{match.awayTeam || "Away Team"}</h2>
              </div>
            </div>

            {/* Match Info */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground pt-4 border-t">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {(() => {
                    if (!match.matchDate) return "تاريخ غير متوفر";
                    try {
                      const date = new Date(match.matchDate);
                      if (Number.isNaN(date.getTime())) return "تاريخ غير متوفر";
                      return format(date, "PPp", { locale: ar });
                    } catch {
                      return "تاريخ غير متوفر";
                    }
                  })()}
                </span>
              </div>
              {match.venue && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{match.venue}</span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Prediction */}
            {match.prediction && !isFinished && (
              <PredictionDetail
                prediction={match.prediction}
                homeTeam={match.homeTeam}
                awayTeam={match.awayTeam}
              />
            )}

            {/* Team Form Comparison */}
            <Card className="p-6">
              <h3 className="font-accent text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                مقارنة الأداء
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <h4 className="font-semibold mb-3">{match.homeTeam}</h4>
                  {homeStats?.form && homeStats.form.length > 0 ? (
                    <div className="flex justify-center gap-1">
                      {homeStats.form.slice(-5).map((result, idx) => (
                        <div
                          key={idx}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            result === "W"
                              ? "bg-primary text-primary-foreground"
                              : result === "D"
                              ? "bg-muted text-muted-foreground"
                              : "bg-destructive text-destructive-foreground"
                          }`}
                        >
                          {result === "W" ? "ف" : result === "D" ? "ت" : "خ"}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">لا توجد بيانات</p>
                  )}
                </div>
                <div className="text-center">
                  <h4 className="font-semibold mb-3">{match.awayTeam}</h4>
                  {awayStats?.form && awayStats.form.length > 0 ? (
                    <div className="flex justify-center gap-1">
                      {awayStats.form.slice(-5).map((result, idx) => (
                        <div
                          key={idx}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            result === "W"
                              ? "bg-primary text-primary-foreground"
                              : result === "D"
                              ? "bg-muted text-muted-foreground"
                              : "bg-destructive text-destructive-foreground"
                          }`}
                        >
                          {result === "W" ? "ف" : result === "D" ? "ت" : "خ"}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">لا توجد بيانات</p>
                  )}
                </div>
              </div>
            </Card>

            {/* Statistics */}
            <Card className="p-6">
              <h3 className="font-accent text-xl font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                إحصائيات الفريقين
              </h3>
              <div className="space-y-4">
                {homeStats && awayStats && (
                  <>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{homeStats.matchesPlayed}</span>
                        <span className="text-muted-foreground">المباريات</span>
                        <span>{awayStats.matchesPlayed}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold">{homeStats.wins}</span>
                        <span className="text-muted-foreground">الانتصارات</span>
                        <span className="font-semibold">{awayStats.wins}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>{homeStats.draws}</span>
                        <span className="text-muted-foreground">التعادلات</span>
                        <span>{awayStats.draws}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>{homeStats.goalsFor}</span>
                        <span className="text-muted-foreground">الأهداف المسجلة</span>
                        <span>{awayStats.goalsFor}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>{homeStats.goalsAgainst}</span>
                        <span className="text-muted-foreground">الأهداف المستقبلة</span>
                        <span>{awayStats.goalsAgainst}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Users className="h-4 w-4" />
                معلومات سريعة
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الحالة</span>
                  <span className="font-medium">
                    {isLive ? "مباشر" : isFinished ? "انتهت" : "قادمة"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">البطولة</span>
                  <span className="font-medium">{match.league}</span>
                </div>
                {match.venue && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">الملعب</span>
                    <span className="font-medium">{match.venue}</span>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
