import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, TrendingUp } from "lucide-react";
import type { Prediction } from "@shared/schema";

interface PredictionDetailProps {
  prediction: Prediction;
  homeTeam: string;
  awayTeam: string;
}

export function PredictionDetail({ prediction, homeTeam, awayTeam }: PredictionDetailProps) {
  const maxProb = Math.max(
    prediction.homeWinProbability,
    prediction.drawProbability,
    prediction.awayWinProbability
  );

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
    <Card className="p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-accent text-lg font-semibold">توقعات الذكاء الاصطناعي</h3>
              <p className="text-sm text-muted-foreground">تحليل شامل مدعوم بالـ AI</p>
            </div>
          </div>
          <Badge className={getConfidenceColor(prediction.confidence)} data-testid="badge-prediction-confidence">
            {getConfidenceLabel(prediction.confidence)}
          </Badge>
        </div>

        {/* Probabilities */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">فوز {homeTeam}</span>
              <span className="font-bold text-primary">{prediction.homeWinProbability}%</span>
            </div>
            <Progress 
              value={prediction.homeWinProbability} 
              className="h-3"
              data-testid="progress-home-win"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">التعادل</span>
              <span className="font-bold">{prediction.drawProbability}%</span>
            </div>
            <Progress 
              value={prediction.drawProbability} 
              className="h-3"
              data-testid="progress-draw"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">فوز {awayTeam}</span>
              <span className="font-bold text-chart-2">{prediction.awayWinProbability}%</span>
            </div>
            <Progress 
              value={prediction.awayWinProbability} 
              className="h-3"
              data-testid="progress-away-win"
            />
          </div>
        </div>

        {/* AI Insight */}
        <div className="rounded-md bg-muted/50 p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span>تحليل الذكاء الاصطناعي</span>
          </div>
          <p className="text-sm leading-relaxed" data-testid="text-ai-insight">
            {prediction.aiInsight}
          </p>
        </div>

        {/* Predicted Score */}
        {prediction.predictedScore && (
          <div className="text-center p-4 rounded-md bg-primary/5 border-2 border-primary/20">
            <div className="text-xs text-muted-foreground mb-2">النتيجة المتوقعة</div>
            <div className="text-3xl font-bold font-accent text-primary" data-testid="text-predicted-score">
              {prediction.predictedScore}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
