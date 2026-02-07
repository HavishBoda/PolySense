// src/index.ts
import express from 'express';
import WebSocket from 'ws';
import axios from 'axios';
import { Team, Game } from './types';
import cors from 'cors';
import { gameService } from './services/gameService';

const app = express();
app.use(cors());

const ws = new WebSocket('wss://sports-api.polymarket.com/ws');
const baseURL = "https://gamma-api.polymarket.com";
const teamsMap = new Map<string, Team>();

ws.onopen = () => {
  console.log('Connected to Sports WebSocket');
};

ws.onmessage = (event) => {
  // Respond to server PING
  if (event.data === 'ping') {
    ws.send('pong');
  }

  try {
    // Parse and handle sports updates
    const gameUpdate: Game = JSON.parse(event.data.toString());
    gameService.updateGame(gameUpdate);
  } catch (e) {
        console.error('Error parsing sports data:', e);
  }
};

ws.onclose = () => {
  console.log('Disconnected');
};

ws.onerror = (error) => {
  console.error('WebSocket error:', error);
};

// express routes
app.get('/api/leagues/:league', async (req, res) => {
    const { league } = req.params;
    
    try {
        const teams = await getTeams(league);
        res.json(teams);

    } catch (error) {
        console.error('Error fetching league data:', error);
        res.status(500).json({ error: 'Failed to fetch league data' });
    }
});

app.get('/api/games/current', (req, res) => {
    const { team, league } = req.query;

    if (typeof team !== 'string' || typeof league !== 'string') {
        return res.status(400).json({ error: 'Team and league are required' });
    }

    const game = gameService.findActiveGame(team, league);
    res.json({ game });
})

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})

// get teams from a league
const getTeams = async (league: string) => {
    try {
        const response = await axios.get<Team[]>(`${baseURL}/teams?league=${league}`);
        const teams = response.data;

        teams.forEach(team => {
            teamsMap.set(team.name, team);
        });

        return teams;
    } catch (error) {
        console.error('Error in getTeams:', error);
        throw error;
    }
};

const getMarkets = async (teams: JSON) => {
    const response = await axios.get(``)
}
