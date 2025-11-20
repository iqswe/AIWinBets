import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { LeagueTable } from "@/components/league-table";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TableSkeleton } from "@/components/loading-skeleton";
import { Trophy } from "lucide-react";
import type { LeagueWithStandings } from "@shared/schema";

export default function Leagues() {
  const [selectedLeague, setSelectedLeague] = useState("premier-league");

  const { data: leagues, isLoading } = useQuery<LeagueWithStandings[]>({
    queryKey: ["/api/leagues"],
  });

  const currentLeague = leagues?.find((l) => l.id === selectedLeague) || leagues?.[0];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-accent text-4xl font-bold mb-2 flex items-center gap-3">
            <Trophy className="h-10 w-10 text-primary" />
            الدوريات والبطولات
          </h1>
          <p className="text-lg text-muted-foreground">
            جداول الترتيب والإحصائيات للدوريات الكبرى
          </p>
        </div>

        {isLoading ? (
          <TableSkeleton />
        ) : leagues && leagues.length > 0 ? (
          <Tabs value={selectedLeague} onValueChange={setSelectedLeague}>
            <TabsList className="mb-8 flex-wrap h-auto gap-2">
              {leagues.map((league) => (
                <TabsTrigger
                  key={league.id}
                  value={league.id}
                  className="gap-2"
                  data-testid={`tab-league-${league.id}`}
                >
                  {league.logo && (
                    <img src={league.logo} alt={league.name} className="h-4 w-4" />
                  )}
                  {league.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {leagues.map((league) => (
              <TabsContent key={league.id} value={league.id} className="space-y-6">
                {/* League Header */}
                <Card className="p-6">
                  <div className="flex items-center gap-4">
                    {league.logo && (
                      <img
                        src={league.logo}
                        alt={league.name}
                        className="h-16 w-16 object-contain"
                      />
                    )}
                    <div>
                      <h2 className="font-accent text-2xl font-bold">{league.name}</h2>
                      <p className="text-muted-foreground">
                        {league.country} • موسم {league.season}
                      </p>
                    </div>
                  </div>
                </Card>

                {/* League Table */}
                {league.standings && league.standings.length > 0 ? (
                  <LeagueTable standings={league.standings} leagueName={league.name} />
                ) : (
                  <Card className="p-12 text-center">
                    <Trophy className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">لا توجد بيانات</h3>
                    <p className="text-muted-foreground">
                      جدول الترتيب غير متوفر حالياً
                    </p>
                  </Card>
                )}
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          <Card className="p-12 text-center">
            <Trophy className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">لا توجد دوريات</h3>
            <p className="text-muted-foreground">لم نتمكن من العثور على أي دوريات</p>
          </Card>
        )}
      </div>
    </div>
  );
}
