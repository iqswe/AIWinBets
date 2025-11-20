import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";
import { Link } from "wouter";
import type { MatchWithPrediction } from "@shared/schema";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

interface MatchCardProps {
  match: MatchWithPrediction;
}

export function MatchCard({ match }: MatchCardProps) {
  const isLive = match.status === "live";
  const isFinished = match.status === "finished";
  const prediction = match.prediction;

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case "high":
        return "bg-primary text-primary-foreground";
      case "medium":
        return "bg-chart-3 text-white";
      case "low":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  const getConfidenceLabel = (confidence: string) => {
    switch (confidence) {
      case "high":
        return "ثقة عالية";
      case "medium":
        return "ثقة متوسطة";
      case "low":
        return "ثقة منخفضة";
      default:
        return confidence;
    }
  };

  return (
    <Link href={`/match/${match.id}`}>
      <a data-testid={`card-match-${match.id}`}>
        <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer">
          <div className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {match.leagueLogo && (
                  <img
                    src={match.leagueLogo}
                    alt={match.league}
                    className="h-5 w-5 object-contain"
                  />
                )}
                <span className="text-sm font-medium text-muted-foreground truncate">
                  {match.league}
                </span>
              </div>
              {isLive && (
                <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                  مباشر
                </Badge>
              )}
              {isFinished && (
                <Badge variant="secondary">انتهت</Badge>
              )}
            </div>

            {/* Match Date/Time */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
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

            {/* Teams */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {match.homeTeamLogo ? (
                    <img
                      src={match.homeTeamLogo}
                      alt={match.homeTeam}
                      className="h-8 w-8 object-contain"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold">
                      {match.homeTeam.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="font-semibold text-base">{match.homeTeam}</span>
                </div>
                {(isLive || isFinished) && match.homeScore !== null && (
                  <span className="text-2xl font-bold">{match.homeScore}</span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  {match.awayTeamLogo ? (
                    <img
                      src={match.awayTeamLogo}
                      alt={match.awayTeam}
                      className="h-8 w-8 object-contain"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold">
                      {match.awayTeam.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="font-semibold text-base">{match.awayTeam}</span>
                </div>
                {(isLive || isFinished) && match.awayScore !== null && (
                  <span className="text-2xl font-bold">{match.awayScore}</span>
                )}
              </div>
            </div>

            {/* AI Prediction */}
            {prediction && !isFinished && (
              <div className="pt-3 border-t space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">
                    توقع الذكاء الاصطناعي
                  </span>
                  <Badge className={getConfidenceColor(prediction.confidence)} data-testid={`badge-confidence-${match.id}`}>
                    {getConfidenceLabel(prediction.confidence)}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center p-2 rounded-md bg-muted/50">
                    <div className="text-xs text-muted-foreground mb-1">فوز الأول</div>
                    <div className="text-lg font-bold text-primary">
                      {prediction.homeWinProbability}%
                    </div>
                  </div>
                  <div className="text-center p-2 rounded-md bg-muted/50">
                    <div className="text-xs text-muted-foreground mb-1">تعادل</div>
                    <div className="text-lg font-bold">
                      {prediction.drawProbability}%
                    </div>
                  </div>
                  <div className="text-center p-2 rounded-md bg-muted/50">
                    <div className="text-xs text-muted-foreground mb-1">فوز الثاني</div>
                    <div className="text-lg font-bold text-chart-2">
                      {prediction.awayWinProbability}%
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Venue */}
            {match.venue && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
                <MapPin className="h-3 w-3" />
                <span>{match.venue}</span>
              </div>
            )}
          </div>
        </Card>
      </a>
    </Link>
  );
}
