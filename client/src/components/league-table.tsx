import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { TeamStats } from "@shared/schema";

interface LeagueTableProps {
  standings: TeamStats[];
  leagueName: string;
}

export function LeagueTable({ standings, leagueName }: LeagueTableProps) {
  const getPositionColor = (position: number) => {
    if (position <= 4) return "border-r-4 border-r-primary";
    if (position >= standings.length - 2) return "border-r-4 border-r-destructive";
    return "";
  };

  const getFormBadge = (result: string) => {
    switch (result) {
      case "W":
        return <Badge className="bg-primary text-primary-foreground w-6 h-6 p-0 flex items-center justify-center" data-testid="badge-form-win">ف</Badge>;
      case "D":
        return <Badge className="bg-muted text-muted-foreground w-6 h-6 p-0 flex items-center justify-center" data-testid="badge-form-draw">ت</Badge>;
      case "L":
        return <Badge className="bg-destructive text-destructive-foreground w-6 h-6 p-0 flex items-center justify-center" data-testid="badge-form-loss">خ</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-accent text-xl font-semibold" data-testid="heading-league-table">
        جدول ترتيب {leagueName}
      </h3>
      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12 text-center">#</TableHead>
              <TableHead>الفريق</TableHead>
              <TableHead className="text-center hidden md:table-cell">لعب</TableHead>
              <TableHead className="text-center hidden md:table-cell">فاز</TableHead>
              <TableHead className="text-center hidden md:table-cell">تعادل</TableHead>
              <TableHead className="text-center hidden md:table-cell">خسر</TableHead>
              <TableHead className="text-center hidden lg:table-cell">له</TableHead>
              <TableHead className="text-center hidden lg:table-cell">عليه</TableHead>
              <TableHead className="text-center hidden lg:table-cell">الفارق</TableHead>
              <TableHead className="text-center font-bold">النقاط</TableHead>
              <TableHead className="hidden xl:table-cell">الأداء</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {standings.map((team) => (
              <TableRow
                key={team.id}
                className={getPositionColor(team.position || 0)}
                data-testid={`row-team-${team.position}`}
              >
                <TableCell className="text-center font-semibold">
                  {team.position}
                </TableCell>
                <TableCell className="font-medium">{team.teamName}</TableCell>
                <TableCell className="text-center hidden md:table-cell">
                  {team.matchesPlayed}
                </TableCell>
                <TableCell className="text-center hidden md:table-cell">
                  {team.wins}
                </TableCell>
                <TableCell className="text-center hidden md:table-cell">
                  {team.draws}
                </TableCell>
                <TableCell className="text-center hidden md:table-cell">
                  {team.losses}
                </TableCell>
                <TableCell className="text-center hidden lg:table-cell">
                  {team.goalsFor}
                </TableCell>
                <TableCell className="text-center hidden lg:table-cell">
                  {team.goalsAgainst}
                </TableCell>
                <TableCell className="text-center hidden lg:table-cell">
                  {team.goalsFor - team.goalsAgainst > 0 ? "+" : ""}
                  {team.goalsFor - team.goalsAgainst}
                </TableCell>
                <TableCell className="text-center font-bold text-primary">
                  {team.points}
                </TableCell>
                <TableCell className="hidden xl:table-cell">
                  <div className="flex gap-1">
                    {team.form?.slice(-5).map((result, idx) => (
                      <div key={idx}>{getFormBadge(result)}</div>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-r-4 border-r-primary" />
          <span>دوري أبطال أوروبا</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-r-4 border-r-destructive" />
          <span>الهبوط</span>
        </div>
      </div>
    </div>
  );
}
