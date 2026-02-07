export interface Team {
  id: number;
  name: string;
  league: string;
  record: string;
  logo: string;
  abbreviation: string;
  alias: string;
  createdAt: string;
  updatedAt: string;
  providerId: number;
  color: string;
};

export interface GameState {
  activeGames: Map<string, Game>;
  pastGames: Map<string, Game[]>;
  teamSubscriptions: Map<string, Set<WebSocket>>;
};

export interface Game {
  gameId: string;           // Unique identifier for the game
  league: string;           // e.g., "NFL"
  status: 'scheduled' | 'in-progress' | 'completed';
  startTime: string;        // ISO 8601 timestamp
  homeTeam: string;         // Team abbreviation (e.g., "BUF")
  awayTeam: string;         // Team abbreviation (e.g., "NE")
  score?: {                 // Only present when game is in progress or completed
    home: number;
    away: number;
    period?: string;       // e.g., "Q4", "OT", "Final"
  };
  marketId?: string;        // ID for the main market for this game
}
