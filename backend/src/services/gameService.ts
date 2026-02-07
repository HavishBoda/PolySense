// src/services/gameService.ts

import { Game } from '../types';

class GameService {
  private activeGames = new Map<string, Game>();
  private pastGames = new Map<string, Game[]>();

  // Add or update a game
  public updateGame(game: Game): void {
    if (game.status === 'completed') {
      this.moveToPastGames(game);
    } else {
      this.activeGames.set(game.gameId, game);
    }
  }

  // Find active game by team and league
  public findActiveGame(teamAbbr: string, league: string): Game | undefined {
    try {
      // Input validation
      if (!teamAbbr || !league) {
        console.warn('Missing team abbreviation or league');
        return undefined;
      }

      const upperTeamAbbr = teamAbbr.toUpperCase();
      const upperLeague = league.toUpperCase();
      
      return Array.from(this.activeGames.values()).find(game => {
        // Skip invalid game objects
        if (!game || !game.league || !game.homeTeam || !game.awayTeam) {
          console.warn('Skipping invalid game data:', game);
          return false;
        }
        
        try {
          return (
            game.league.toUpperCase() === upperLeague && 
            (game.homeTeam.toUpperCase() === upperTeamAbbr || 
             game.awayTeam.toUpperCase() === upperTeamAbbr)
          );
        } catch (error) {
          console.error('Error processing game:', game, error);
          return false;
        }
      });
    } catch (error) {
      console.error('Error in findActiveGame:', error);
      return undefined;
    }
  }

  // Find past games by team and league
  public findPastGames(teamAbbr: string, league: string, limit = 5): Game[] {
    const past = this.pastGames.get(teamAbbr) || [];
    return past
      .filter(game => game.league === league)
      .slice(0, limit);
  }

  // Move completed game to past games
  private moveToPastGames(game: Game): void {
    this.activeGames.delete(game.gameId);
    
    [game.homeTeam, game.awayTeam].forEach(team => {
      if (!this.pastGames.has(team)) {
        this.pastGames.set(team, []);
      }
      this.pastGames.get(team)!.unshift(game); // Add to beginning of array
    });
  }
}

export const gameService = new GameService();