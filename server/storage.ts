import type {
  Match,
  InsertMatch,
  Prediction,
  InsertPrediction,
  TeamStats,
  InsertTeamStats,
  League,
  InsertLeague,
  MatchWithPrediction,
  LeagueWithStandings,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Match operations
  getAllMatches(): Promise<Match[]>;
  getMatch(id: string): Promise<Match | undefined>;
  getMatchesByStatus(status: string): Promise<Match[]>;
  getMatchesByLeague(league: string): Promise<Match[]>;
  createMatch(match: InsertMatch): Promise<Match>;
  updateMatch(id: string, match: Partial<Match>): Promise<Match | undefined>;

  // Prediction operations
  getPrediction(matchId: string): Promise<Prediction | undefined>;
  getAllPredictions(): Promise<Prediction[]>;
  createPrediction(prediction: InsertPrediction): Promise<Prediction>;

  // Team Stats operations
  getTeamStats(teamName: string): Promise<TeamStats | undefined>;
  getLeagueStandings(league: string): Promise<TeamStats[]>;
  createTeamStats(stats: InsertTeamStats): Promise<TeamStats>;
  updateTeamStats(
    id: string,
    stats: Partial<TeamStats>
  ): Promise<TeamStats | undefined>;

  // League operations
  getAllLeagues(): Promise<League[]>;
  getLeague(id: string): Promise<League | undefined>;
  createLeague(league: InsertLeague): Promise<League>;

  // Combined operations
  getMatchWithPrediction(id: string): Promise<MatchWithPrediction | undefined>;
  getAllMatchesWithPredictions(): Promise<MatchWithPrediction[]>;
  getLeagueWithStandings(id: string): Promise<LeagueWithStandings | undefined>;
  getAllLeaguesWithStandings(): Promise<LeagueWithStandings[]>;
}

export class MemStorage implements IStorage {
  private matches: Map<string, Match>;
  private predictions: Map<string, Prediction>;
  private teamStats: Map<string, TeamStats>;
  private leagues: Map<string, League>;

  constructor() {
    this.matches = new Map();
    this.predictions = new Map();
    this.teamStats = new Map();
    this.leagues = new Map();
  }

  // Match operations
  async getAllMatches(): Promise<Match[]> {
    return Array.from(this.matches.values());
  }

  async getMatch(id: string): Promise<Match | undefined> {
    return this.matches.get(id);
  }

  async getMatchesByStatus(status: string): Promise<Match[]> {
    return Array.from(this.matches.values()).filter((m) => m.status === status);
  }

  async getMatchesByLeague(league: string): Promise<Match[]> {
    return Array.from(this.matches.values()).filter((m) => m.league === league);
  }

  async createMatch(insertMatch: InsertMatch): Promise<Match> {
    const id = randomUUID();
    const match: Match = { ...insertMatch, id } as Match;
    this.matches.set(id, match);
    return match;
  }

  async updateMatch(
    id: string,
    updateData: Partial<Match>
  ): Promise<Match | undefined> {
    const match = this.matches.get(id);
    if (!match) return undefined;
    const updated = { ...match, ...updateData };
    this.matches.set(id, updated);
    return updated;
  }

  // Prediction operations
  async getPrediction(matchId: string): Promise<Prediction | undefined> {
    return Array.from(this.predictions.values()).find(
      (p) => p.matchId === matchId
    );
  }

  async getAllPredictions(): Promise<Prediction[]> {
    return Array.from(this.predictions.values());
  }

  async createPrediction(insertPrediction: InsertPrediction): Promise<Prediction> {
    const id = randomUUID();
    const prediction: Prediction = {
      ...insertPrediction,
      id,
      createdAt: new Date(),
    } as Prediction;
    this.predictions.set(id, prediction);
    return prediction;
  }

  // Team Stats operations
  async getTeamStats(teamName: string): Promise<TeamStats | undefined> {
    return Array.from(this.teamStats.values()).find(
      (s) => s.teamName === teamName
    );
  }

  async getLeagueStandings(league: string): Promise<TeamStats[]> {
    return Array.from(this.teamStats.values())
      .filter((s) => s.league === league)
      .sort((a, b) => (b.position || 0) - (a.position || 0));
  }

  async createTeamStats(insertStats: InsertTeamStats): Promise<TeamStats> {
    const id = randomUUID();
    const stats: TeamStats = { ...insertStats, id } as TeamStats;
    this.teamStats.set(id, stats);
    return stats;
  }

  async updateTeamStats(
    id: string,
    updateData: Partial<TeamStats>
  ): Promise<TeamStats | undefined> {
    const stats = this.teamStats.get(id);
    if (!stats) return undefined;
    const updated = { ...stats, ...updateData };
    this.teamStats.set(id, updated);
    return updated;
  }

  // League operations
  async getAllLeagues(): Promise<League[]> {
    return Array.from(this.leagues.values());
  }

  async getLeague(id: string): Promise<League | undefined> {
    return this.leagues.get(id);
  }

  async createLeague(insertLeague: InsertLeague): Promise<League> {
    const id = randomUUID();
    const league: League = { ...insertLeague, id } as League;
    this.leagues.set(id, league);
    return league;
  }

  // Combined operations
  async getMatchWithPrediction(
    id: string
  ): Promise<MatchWithPrediction | undefined> {
    const match = await this.getMatch(id);
    if (!match) return undefined;
    const prediction = await this.getPrediction(id);
    return { ...match, prediction };
  }

  async getAllMatchesWithPredictions(): Promise<MatchWithPrediction[]> {
    const matches = await this.getAllMatches();
    return Promise.all(
      matches.map(async (match) => {
        const prediction = await this.getPrediction(match.id);
        return { ...match, prediction };
      })
    );
  }

  async getLeagueWithStandings(
    id: string
  ): Promise<LeagueWithStandings | undefined> {
    const league = await this.getLeague(id);
    if (!league) return undefined;
    const standings = await this.getLeagueStandings(league.name);
    return { ...league, standings };
  }

  async getAllLeaguesWithStandings(): Promise<LeagueWithStandings[]> {
    const leagues = await this.getAllLeagues();
    return Promise.all(
      leagues.map(async (league) => {
        const standings = await this.getLeagueStandings(league.name);
        return { ...league, standings };
      })
    );
  }
}

export const storage = new MemStorage();
