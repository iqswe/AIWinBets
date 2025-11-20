import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Match status enum
export const MatchStatus = {
  UPCOMING: "upcoming",
  LIVE: "live",
  FINISHED: "finished",
} as const;

export type MatchStatusType = typeof MatchStatus[keyof typeof MatchStatus];

// Matches table
export const matches = pgTable("matches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  homeTeam: text("home_team").notNull(),
  awayTeam: text("away_team").notNull(),
  homeTeamLogo: text("home_team_logo"),
  awayTeamLogo: text("away_team_logo"),
  league: text("league").notNull(),
  leagueCountry: text("league_country").notNull(),
  leagueLogo: text("league_logo"),
  matchDate: timestamp("match_date").notNull(),
  status: text("status").notNull().default(MatchStatus.UPCOMING),
  homeScore: integer("home_score"),
  awayScore: integer("away_score"),
  venue: text("venue"),
});

export const insertMatchSchema = createInsertSchema(matches).omit({
  id: true,
});

export type InsertMatch = z.infer<typeof insertMatchSchema>;
export type Match = typeof matches.$inferSelect;

// AI Predictions table
export const predictions = pgTable("predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  matchId: varchar("match_id").notNull().references(() => matches.id),
  homeWinProbability: integer("home_win_probability").notNull(),
  drawProbability: integer("draw_probability").notNull(),
  awayWinProbability: integer("away_win_probability").notNull(),
  confidence: text("confidence").notNull(), // "high", "medium", "low"
  aiInsight: text("ai_insight").notNull(),
  predictedScore: text("predicted_score"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertPredictionSchema = createInsertSchema(predictions).omit({
  id: true,
  createdAt: true,
});

export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type Prediction = typeof predictions.$inferSelect;

// Team Statistics
export const teamStats = pgTable("team_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  teamName: text("team_name").notNull(),
  league: text("league").notNull(),
  matchesPlayed: integer("matches_played").notNull().default(0),
  wins: integer("wins").notNull().default(0),
  draws: integer("draws").notNull().default(0),
  losses: integer("losses").notNull().default(0),
  goalsFor: integer("goals_for").notNull().default(0),
  goalsAgainst: integer("goals_against").notNull().default(0),
  points: integer("points").notNull().default(0),
  position: integer("position"),
  form: text("form").array(), // ["W", "D", "L", "W", "W"]
});

export const insertTeamStatsSchema = createInsertSchema(teamStats).omit({
  id: true,
});

export type InsertTeamStats = z.infer<typeof insertTeamStatsSchema>;
export type TeamStats = typeof teamStats.$inferSelect;

// League Information
export const leagues = pgTable("leagues", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  country: text("country").notNull(),
  logo: text("logo"),
  flagUrl: text("flag_url"),
  season: text("season").notNull(),
});

export const insertLeagueSchema = createInsertSchema(leagues).omit({
  id: true,
});

export type InsertLeague = z.infer<typeof insertLeagueSchema>;
export type League = typeof leagues.$inferSelect;

// Type for combined match with prediction
export type MatchWithPrediction = Match & {
  prediction?: Prediction;
};

// Type for league with standings
export type LeagueWithStandings = League & {
  standings: TeamStats[];
};
