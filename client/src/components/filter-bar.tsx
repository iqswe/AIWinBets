import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Filter } from "lucide-react";

interface FilterBarProps {
  selectedLeague: string;
  onLeagueChange: (league: string) => void;
  selectedDate: string;
  onDateChange: (date: string) => void;
  matchCount?: number;
}

export function FilterBar({
  selectedLeague,
  onLeagueChange,
  selectedDate,
  onDateChange,
  matchCount,
}: FilterBarProps) {
  const leagues = [
    { value: "all", label: "جميع الدوريات" },
    { value: "premier-league", label: "الدوري الإنجليزي" },
    { value: "la-liga", label: "الدوري الإسباني" },
    { value: "serie-a", label: "الدوري الإيطالي" },
    { value: "bundesliga", label: "الدوري الألماني" },
    { value: "ligue-1", label: "الدوري الفرنسي" },
    { value: "champions-league", label: "دوري أبطال أوروبا" },
  ];

  const dates = [
    { value: "today", label: "اليوم" },
    { value: "tomorrow", label: "غداً" },
    { value: "week", label: "هذا الأسبوع" },
    { value: "all", label: "جميع التواريخ" },
  ];

  return (
    <div className="bg-card border-y py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">تصفية المباريات</span>
            {matchCount !== undefined && (
              <Badge variant="secondary" data-testid="badge-match-count">
                {matchCount} مباراة
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <Select value={selectedLeague} onValueChange={onLeagueChange}>
              <SelectTrigger className="w-[200px]" data-testid="select-league">
                <SelectValue placeholder="اختر الدوري" />
              </SelectTrigger>
              <SelectContent>
                {leagues.map((league) => (
                  <SelectItem key={league.value} value={league.value}>
                    {league.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDate} onValueChange={onDateChange}>
              <SelectTrigger className="w-[180px]" data-testid="select-date">
                <Calendar className="h-4 w-4 ml-2" />
                <SelectValue placeholder="اختر التاريخ" />
              </SelectTrigger>
              <SelectContent>
                {dates.map((date) => (
                  <SelectItem key={date.value} value={date.value}>
                    {date.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onLeagueChange("all");
                onDateChange("today");
              }}
              data-testid="button-reset-filters"
            >
              إعادة تعيين
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
