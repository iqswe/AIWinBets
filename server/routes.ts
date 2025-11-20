import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { seedDatabase } from "./seed-data";

// Initialize database with seed data
let isSeeded = false;
async function ensureSeeded() {
  if (!isSeeded) {
    await seedDatabase();
    isSeeded = true;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Seed database on startup
  await ensureSeeded();

  // Get all matches with predictions
  app.get("/api/matches", async (req, res) => {
    try {
      const { league, date } = req.query;
      let matches = await storage.getAllMatchesWithPredictions();

      // Filter by league if specified
      if (league && league !== "all") {
        const leagueMap: Record<string, string> = {
          "premier-league": "الدوري الإنجليزي الممتاز",
          "la-liga": "الدوري الإسباني",
          "serie-a": "الدوري الإيطالي",
          "bundesliga": "الدوري الألماني",
          "ligue-1": "الدوري الفرنسي",
          "champions-league": "دوري أبطال أوروبا",
        };
        const leagueName = leagueMap[league as string];
        if (leagueName) {
          matches = matches.filter((m) => m.league === leagueName);
        }
      }

      // Filter by date if specified
      if (date && date !== "all") {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const nextWeek = new Date(today);
        nextWeek.setDate(nextWeek.getDate() + 7);

        if (date === "today") {
          matches = matches.filter((m) => {
            const matchDate = new Date(m.matchDate);
            return matchDate >= today && matchDate < tomorrow;
          });
        } else if (date === "tomorrow") {
          const dayAfterTomorrow = new Date(tomorrow);
          dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);
          matches = matches.filter((m) => {
            const matchDate = new Date(m.matchDate);
            return matchDate >= tomorrow && matchDate < dayAfterTomorrow;
          });
        } else if (date === "week") {
          matches = matches.filter((m) => {
            const matchDate = new Date(m.matchDate);
            return matchDate >= today && matchDate < nextWeek;
          });
        }
      }

      // Sort by match date
      matches.sort(
        (a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime()
      );

      res.json(matches);
    } catch (error) {
      console.error("Error fetching matches:", error);
      res.status(500).json({ error: "Failed to fetch matches" });
    }
  });

  // Get single match with prediction
  app.get("/api/matches/:id", async (req, res) => {
    try {
      const match = await storage.getMatchWithPrediction(req.params.id);
      if (!match) {
        return res.status(404).json({ error: "Match not found" });
      }
      res.json(match);
    } catch (error) {
      console.error("Error fetching match:", error);
      res.status(500).json({ error: "Failed to fetch match" });
    }
  });

  // Get live matches
  app.get("/api/matches/live", async (req, res) => {
    try {
      const liveMatches = await storage.getMatchesByStatus("live");
      const withPredictions = await Promise.all(
        liveMatches.map(async (match) => {
          const prediction = await storage.getPrediction(match.id);
          return { ...match, prediction };
        })
      );
      res.json(withPredictions);
    } catch (error) {
      console.error("Error fetching live matches:", error);
      res.status(500).json({ error: "Failed to fetch live matches" });
    }
  });

  // Get all predictions
  app.get("/api/predictions", async (req, res) => {
    try {
      const { league, date } = req.query;
      let matches = await storage.getAllMatchesWithPredictions();

      // Only show matches with predictions
      matches = matches.filter((m) => m.prediction);

      // Filter by league
      if (league && league !== "all") {
        const leagueMap: Record<string, string> = {
          "premier-league": "الدوري الإنجليزي الممتاز",
          "la-liga": "الدوري الإسباني",
          "serie-a": "الدوري الإيطالي",
          "bundesliga": "الدوري الألماني",
          "ligue-1": "الدوري الفرنسي",
          "champions-league": "دوري أبطال أوروبا",
        };
        const leagueName = leagueMap[league as string];
        if (leagueName) {
          matches = matches.filter((m) => m.league === leagueName);
        }
      }

      // Filter by date
      if (date && date !== "all") {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const nextWeek = new Date(today);
        nextWeek.setDate(nextWeek.getDate() + 7);

        if (date === "today") {
          matches = matches.filter((m) => {
            const matchDate = new Date(m.matchDate);
            return matchDate >= today && matchDate < tomorrow;
          });
        } else if (date === "tomorrow") {
          const dayAfterTomorrow = new Date(tomorrow);
          dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);
          matches = matches.filter((m) => {
            const matchDate = new Date(m.matchDate);
            return matchDate >= tomorrow && matchDate < dayAfterTomorrow;
          });
        } else if (date === "week") {
          matches = matches.filter((m) => {
            const matchDate = new Date(m.matchDate);
            return matchDate >= today && matchDate < nextWeek;
          });
        }
      }

      // Sort by match date
      matches.sort(
        (a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime()
      );

      res.json(matches);
    } catch (error) {
      console.error("Error fetching predictions:", error);
      res.status(500).json({ error: "Failed to fetch predictions" });
    }
  });

  // Get team stats
  app.get("/api/teams/stats/:teamName", async (req, res) => {
    try {
      const stats = await storage.getTeamStats(decodeURIComponent(req.params.teamName));
      if (!stats) {
        return res.status(404).json({ error: "Team stats not found" });
      }
      res.json(stats);
    } catch (error) {
      console.error("Error fetching team stats:", error);
      res.status(500).json({ error: "Failed to fetch team stats" });
    }
  });

  // Get all leagues with standings
  app.get("/api/leagues", async (req, res) => {
    try {
      const leagues = await storage.getAllLeaguesWithStandings();
      res.json(leagues);
    } catch (error) {
      console.error("Error fetching leagues:", error);
      res.status(500).json({ error: "Failed to fetch leagues" });
    }
  });

  // Get single league with standings
  app.get("/api/leagues/:id", async (req, res) => {
    try {
      const league = await storage.getLeagueWithStandings(req.params.id);
      if (!league) {
        return res.status(404).json({ error: "League not found" });
      }
      res.json(league);
    } catch (error) {
      console.error("Error fetching league:", error);
      res.status(500).json({ error: "Failed to fetch league" });
    }
  });

  // Get platform statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const matches = await storage.getAllMatches();
      const predictions = await storage.getAllPredictions();
      const liveMatches = matches.filter((m) => m.status === "live");
      const upcomingMatches = matches.filter((m) => m.status === "upcoming");

      const stats = {
        totalPredictions: predictions.length,
        accuracyRate: 82, // Mock accuracy rate
        liveMatches: liveMatches.length,
        upcomingMatches: upcomingMatches.length,
      };

      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Get detailed statistics
  app.get("/api/stats/detailed", async (req, res) => {
    try {
      const matches = await storage.getAllMatches();
      const predictions = await storage.getAllPredictions();

      const stats = {
        totalPredictions: predictions.length,
        accuracyRate: 82,
        totalMatches: matches.length,
        correctPredictions: Math.floor(predictions.length * 0.82),
        avgConfidence: 78,
        topLeague: "الدوري الإنجليزي الممتاز",
      };

      res.json(stats);
    } catch (error) {
      console.error("Error fetching detailed stats:", error);
      res.status(500).json({ error: "Failed to fetch detailed stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
