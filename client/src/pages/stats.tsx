import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { StatsCard } from "@/components/stats-card";
import { Card } from "@/components/ui/card";
import { StatsCardSkeleton } from "@/components/loading-skeleton";
import { BarChart3, Target, TrendingUp, Zap, Trophy, Award } from "lucide-react";

export default function Stats() {
  const { data: stats, isLoading } = useQuery<{
    totalPredictions: number;
    accuracyRate: number;
    totalMatches: number;
    correctPredictions: number;
    avgConfidence: number;
    topLeague: string;
  }>({
    queryKey: ["/api/stats/detailed"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-chart-1/10 via-background to-chart-2/10 border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="font-accent text-4xl md:text-5xl font-bold mb-4 flex items-center gap-3">
              <BarChart3 className="h-10 w-10 text-primary" />
              الإحصائيات والأداء
            </h1>
            <p className="text-lg text-muted-foreground">
              تتبع دقة توقعاتنا وأداء نظام الذكاء الاصطناعي
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="font-accent text-2xl font-semibold mb-2">نظرة عامة</h2>
            <p className="text-muted-foreground">
              إحصائيات شاملة عن أداء توقعات الذكاء الاصطناعي
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <StatsCardSkeleton key={i} />
              ))}
            </div>
          ) : stats ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                <StatsCard
                  title="إجمالي التوقعات"
                  value={stats.totalPredictions}
                  description="منذ الإطلاق"
                  icon={Target}
                  trend="up"
                  trendValue="+156"
                />
                <StatsCard
                  title="معدل الدقة"
                  value={`${stats.accuracyRate}%`}
                  description="نسبة التوقعات الصحيحة"
                  icon={TrendingUp}
                  trend="up"
                  trendValue="+3.2%"
                />
                <StatsCard
                  title="إجمالي المباريات"
                  value={stats.totalMatches}
                  description="مباريات محللة"
                  icon={Trophy}
                />
                <StatsCard
                  title="توقعات صحيحة"
                  value={stats.correctPredictions}
                  description="من إجمالي التوقعات"
                  icon={Award}
                  trend="up"
                />
                <StatsCard
                  title="متوسط الثقة"
                  value={`${stats.avgConfidence}%`}
                  description="في التوقعات"
                  icon={Zap}
                />
                <StatsCard
                  title="أكثر دوري تحليلاً"
                  value={stats.topLeague}
                  description="الدوري الأكثر نشاطاً"
                  icon={BarChart3}
                />
              </div>

              {/* Additional Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="font-accent text-xl font-semibold mb-4">
                    أداء التوقعات حسب الدوري
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: "الدوري الإنجليزي", accuracy: 78 },
                      { name: "الدوري الإسباني", accuracy: 82 },
                      { name: "الدوري الإيطالي", accuracy: 75 },
                      { name: "الدوري الألماني", accuracy: 80 },
                      { name: "الدوري الفرنسي", accuracy: 76 },
                    ].map((league) => (
                      <div key={league.name} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{league.name}</span>
                          <span className="font-semibold">{league.accuracy}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{ width: `${league.accuracy}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-accent text-xl font-semibold mb-4">
                    توزيع الثقة في التوقعات
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: "ثقة عالية", percentage: 45, color: "bg-primary" },
                      { label: "ثقة متوسطة", percentage: 35, color: "bg-chart-3" },
                      { label: "ثقة منخفضة", percentage: 20, color: "bg-muted" },
                    ].map((item) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{item.label}</span>
                          <span className="font-semibold">{item.percentage}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full ${item.color} transition-all`}
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </>
          ) : (
            <Card className="p-12 text-center">
              <BarChart3 className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">لا توجد إحصائيات</h3>
              <p className="text-muted-foreground">
                لم نتمكن من تحميل البيانات الإحصائية
              </p>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
