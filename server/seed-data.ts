import { storage } from "./storage";
import { generateMatchPrediction } from "./openai";
import type { InsertMatch, InsertLeague, InsertTeamStats } from "@shared/schema";

// Sample leagues
const leagues: InsertLeague[] = [
  {
    name: "الدوري الإنجليزي الممتاز",
    country: "إنجلترا",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/8.png",
    flagUrl: "https://cdn.sportmonks.com/images/countries/png/short/en.png",
    season: "2024/2025",
  },
  {
    name: "الدوري الإسباني",
    country: "إسبانيا",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/564.png",
    flagUrl: "https://cdn.sportmonks.com/images/countries/png/short/es.png",
    season: "2024/2025",
  },
  {
    name: "الدوري الإيطالي",
    country: "إيطاليا",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/384.png",
    flagUrl: "https://cdn.sportmonks.com/images/countries/png/short/it.png",
    season: "2024/2025",
  },
  {
    name: "الدوري الألماني",
    country: "ألمانيا",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/82.png",
    flagUrl: "https://cdn.sportmonks.com/images/countries/png/short/de.png",
    season: "2024/2025",
  },
  {
    name: "الدوري الفرنسي",
    country: "فرنسا",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/301.png",
    flagUrl: "https://cdn.sportmonks.com/images/countries/png/short/fr.png",
    season: "2024/2025",
  },
  {
    name: "دوري أبطال أوروبا",
    country: "أوروبا",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/2.png",
    flagUrl: "https://cdn.sportmonks.com/images/countries/png/short/eu.png",
    season: "2024/2025",
  },
];

// Sample matches
const matches: InsertMatch[] = [
  // Premier League
  {
    homeTeam: "مانشستر سيتي",
    awayTeam: "ليفربول",
    homeTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/16/80.png",
    awayTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/14/62.png",
    league: "الدوري الإنجليزي الممتاز",
    leagueCountry: "إنجلترا",
    leagueLogo: "https://cdn.sportmonks.com/images/soccer/leagues/8.png",
    matchDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    status: "upcoming",
    homeScore: null,
    awayScore: null,
    venue: "ملعب الاتحاد",
  },
  {
    homeTeam: "أرسنال",
    awayTeam: "تشيلسي",
    homeTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/13/77.png",
    awayTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/18/82.png",
    league: "الدوري الإنجليزي الممتاز",
    leagueCountry: "إنجلترا",
    leagueLogo: "https://cdn.sportmonks.com/images/soccer/leagues/8.png",
    matchDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    status: "upcoming",
    homeScore: null,
    awayScore: null,
    venue: "ملعب الإمارات",
  },
  {
    homeTeam: "مانشستر يونايتد",
    awayTeam: "توتنهام",
    homeTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/15/79.png",
    awayTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/17/81.png",
    league: "الدوري الإنجليزي الممتاز",
    leagueCountry: "إنجلترا",
    leagueLogo: "https://cdn.sportmonks.com/images/soccer/leagues/8.png",
    matchDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    status: "upcoming",
    homeScore: null,
    awayScore: null,
    venue: "أولد ترافورد",
  },
  // La Liga
  {
    homeTeam: "ريال مدريد",
    awayTeam: "برشلونة",
    homeTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/5/37.png",
    awayTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/2/34.png",
    league: "الدوري الإسباني",
    leagueCountry: "إسبانيا",
    leagueLogo: "https://cdn.sportmonks.com/images/soccer/leagues/564.png",
    matchDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    status: "upcoming",
    homeScore: null,
    awayScore: null,
    venue: "سانتياغو برنابيو",
  },
  {
    homeTeam: "أتلتيكو مدريد",
    awayTeam: "إشبيلية",
    homeTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/6/38.png",
    awayTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/11/43.png",
    league: "الدوري الإسباني",
    leagueCountry: "إسبانيا",
    leagueLogo: "https://cdn.sportmonks.com/images/soccer/leagues/564.png",
    matchDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    status: "upcoming",
    homeScore: null,
    awayScore: null,
    venue: "واندا ميتروبوليتانو",
  },
  // Serie A
  {
    homeTeam: "إنتر ميلان",
    awayTeam: "يوفنتوس",
    homeTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/12/108.png",
    awayTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/7/103.png",
    league: "الدوري الإيطالي",
    leagueCountry: "إيطاليا",
    leagueLogo: "https://cdn.sportmonks.com/images/soccer/leagues/384.png",
    matchDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    status: "upcoming",
    homeScore: null,
    awayScore: null,
    venue: "سان سيرو",
  },
  // Live match example
  {
    homeTeam: "ميلان",
    awayTeam: "نابولي",
    homeTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/13/109.png",
    awayTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/4/100.png",
    league: "الدوري الإيطالي",
    leagueCountry: "إيطاليا",
    leagueLogo: "https://cdn.sportmonks.com/images/soccer/leagues/384.png",
    matchDate: new Date(),
    status: "live",
    homeScore: 1,
    awayScore: 1,
    venue: "سان سيرو",
  },
  // Bundesliga
  {
    homeTeam: "بايرن ميونخ",
    awayTeam: "بوروسيا دورتموند",
    homeTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/15/15.png",
    awayTeamLogo: "https://cdn.sportmonks.com/images/soccer/teams/7/7.png",
    league: "الدوري الألماني",
    leagueCountry: "ألمانيا",
    leagueLogo: "https://cdn.sportmonks.com/images/soccer/leagues/82.png",
    matchDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
    status: "upcoming",
    homeScore: null,
    awayScore: null,
    venue: "أليانز أرينا",
  },
];

// Sample team stats for Premier League
const teamStatsData: InsertTeamStats[] = [
  {
    teamName: "مانشستر سيتي",
    league: "الدوري الإنجليزي الممتاز",
    matchesPlayed: 20,
    wins: 15,
    draws: 3,
    losses: 2,
    goalsFor: 48,
    goalsAgainst: 15,
    points: 48,
    position: 1,
    form: ["W", "W", "D", "W", "W"],
  },
  {
    teamName: "ليفربول",
    league: "الدوري الإنجليزي الممتاز",
    matchesPlayed: 20,
    wins: 14,
    draws: 4,
    losses: 2,
    goalsFor: 45,
    goalsAgainst: 18,
    points: 46,
    position: 2,
    form: ["W", "D", "W", "W", "D"],
  },
  {
    teamName: "أرسنال",
    league: "الدوري الإنجليزي الممتاز",
    matchesPlayed: 20,
    wins: 13,
    draws: 5,
    losses: 2,
    goalsFor: 42,
    goalsAgainst: 20,
    points: 44,
    position: 3,
    form: ["W", "W", "D", "W", "L"],
  },
  {
    teamName: "تشيلسي",
    league: "الدوري الإنجليزي الممتاز",
    matchesPlayed: 20,
    wins: 11,
    draws: 6,
    losses: 3,
    goalsFor: 38,
    goalsAgainst: 22,
    points: 39,
    position: 4,
    form: ["D", "W", "L", "W", "D"],
  },
  {
    teamName: "مانشستر يونايتد",
    league: "الدوري الإنجليزي الممتاز",
    matchesPlayed: 20,
    wins: 10,
    draws: 6,
    losses: 4,
    goalsFor: 35,
    goalsAgainst: 25,
    points: 36,
    position: 5,
    form: ["W", "L", "D", "W", "W"],
  },
  {
    teamName: "توتنهام",
    league: "الدوري الإنجليزي الممتاز",
    matchesPlayed: 20,
    wins: 10,
    draws: 5,
    losses: 5,
    goalsFor: 40,
    goalsAgainst: 28,
    points: 35,
    position: 6,
    form: ["L", "W", "W", "D", "L"],
  },
];

export async function seedDatabase() {
  console.log("🌱 Starting database seeding...");

  // Create leagues
  console.log("📋 Creating leagues...");
  const createdLeagues = await Promise.all(
    leagues.map((league) => storage.createLeague(league))
  );
  console.log(`✅ Created ${createdLeagues.length} leagues`);

  // Create team stats
  console.log("📊 Creating team statistics...");
  const createdStats = await Promise.all(
    teamStatsData.map((stats) => storage.createTeamStats(stats))
  );
  console.log(`✅ Created ${createdStats.length} team statistics`);

  // Create matches
  console.log("⚽ Creating matches...");
  const createdMatches = await Promise.all(
    matches.map((match) => storage.createMatch(match))
  );
  console.log(`✅ Created ${createdMatches.length} matches`);

  // Generate AI predictions for upcoming matches
  console.log("🤖 Generating AI predictions...");
  const upcomingMatches = createdMatches.filter((m) => m.status === "upcoming");
  let predictionsCreated = 0;

  for (const match of upcomingMatches) {
    try {
      const homeStats = await storage.getTeamStats(match.homeTeam);
      const awayStats = await storage.getTeamStats(match.awayTeam);

      const prediction = await generateMatchPrediction({
        homeTeam: match.homeTeam,
        awayTeam: match.awayTeam,
        league: match.league,
        homeForm: homeStats?.form,
        awayForm: awayStats?.form,
        homeStats: homeStats
          ? {
              wins: homeStats.wins,
              draws: homeStats.draws,
              losses: homeStats.losses,
              goalsFor: homeStats.goalsFor,
              goalsAgainst: homeStats.goalsAgainst,
            }
          : undefined,
        awayStats: awayStats
          ? {
              wins: awayStats.wins,
              draws: awayStats.draws,
              losses: awayStats.losses,
              goalsFor: awayStats.goalsFor,
              goalsAgainst: awayStats.goalsAgainst,
            }
          : undefined,
      });

      await storage.createPrediction({
        matchId: match.id,
        ...prediction,
      });

      predictionsCreated++;
      console.log(`  ✓ Created prediction for ${match.homeTeam} vs ${match.awayTeam}`);
    } catch (error) {
      console.error(
        `  ✗ Failed to create prediction for ${match.homeTeam} vs ${match.awayTeam}:`,
        error
      );
    }
  }

  console.log(`✅ Created ${predictionsCreated} AI predictions`);
  console.log("🎉 Database seeding completed!");
}
