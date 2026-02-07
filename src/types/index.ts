export interface Game {
  gameId: string;
  league: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'postponed' | 'cancelled';
  startTime: string;        // ISO 8601 timestamp
  homeTeam: string;         // Team abbreviation (e.g., "KC")
  awayTeam: string;         // Team abbreviation (e.g., "SF")
  score?: {
    home: number;
    away: number;
    period?: string;        // e.g., "Q1", "Q2", "OT", "Final"
    timeRemaining?: string; // e.g., "12:45"
  };
  marketId?: string;        // ID for betting market
  odds?: {
    spread?: number;        // Point spread
    overUnder?: number;     // Total points over/under
    moneyline?: number;     // Moneyline odds
  };
  // Add any additional fields used in your component
}

export interface Team {
  id: number;
  name: string;
  league: string;
  record: string;
  logo: string;
  abbreviation: string;
  alias: string;
  color: string;
}
