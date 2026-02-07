'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Game } from '@/types';

export default function TeamPage() {
  const params = useParams();
  const league = params.league as string;
  // Convert team parameter to uppercase to match the format used in the backend
  const teamAbbr = (params.team as string).toUpperCase();

  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGameData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:3001/api/games/current?team=${teamAbbr}&league=${league}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch game data');
        }
        
        const data = await response.json();
        setGame(data.game || null);
        setError(null);
      } catch (err) {
        console.error('Error:', err);
        setError('Failed to load game data');
        setGame(null);
      } finally {
        setLoading(false);
      }
    };

    fetchGameData();

    // Set up WebSocket connection for real-time updates
    const ws = new WebSocket('ws://localhost:3001');
    
    ws.onmessage = (event) => {
      if (event.data !== 'pong') {
        const gameUpdate = JSON.parse(event.data);
        if ((gameUpdate.homeTeam === teamAbbr || gameUpdate.awayTeam === teamAbbr) && 
            gameUpdate.league === league) {
          setGame(gameUpdate);
        }
      }
    };

    ws.onopen = () => {
      console.log('WebSocket connected');
      ws.send(JSON.stringify({
        type: 'subscribe',
        team: teamAbbr,
        league: league
      }));
    };

    return () => {
      ws.close();
    };
  }, [league, teamAbbr]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading game data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-red-600 mb-2">Error</h2>
          <p className="text-gray-700 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">No Active Game</h2>
          <p className="text-gray-600 mb-4">There is no active game for this team at the moment.</p>
          <Link 
            href={`/leagues/${league}`}
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Back to {league}
          </Link>
        </div>
      </div>
    );
  }

  const isHomeGame = game.homeTeam === teamAbbr;
  const opponent = isHomeGame ? game.awayTeam : game.homeTeam;
  const teamScore = isHomeGame ? game.score?.home : game.score?.away;
  const opponentScore = isHomeGame ? game.score?.away : game.score?.home;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back button and header */}
        <div className="mb-8">
          <Link 
            href={`/leagues/${league}`}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to {league}
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900">
            {teamAbbr} vs {opponent}
          </h1>
          <div className="text-sm text-gray-500 mt-1">
            {new Date(game.startTime).toLocaleString()} • {game.status}
          </div>
        </div>

        {/* Game card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <div className="text-center">
              <div className="text-4xl font-bold">{teamAbbr}</div>
              <div className="text-5xl font-extrabold my-4">{teamScore ?? '-'}</div>
            </div>
            
            <div className="text-gray-400 font-medium">VS</div>
            
            <div className="text-center">
              <div className="text-4xl font-bold">{opponent}</div>
              <div className="text-5xl font-extrabold my-4">{opponentScore ?? '-'}</div>
            </div>
          </div>

          {game.score?.period && (
            <div className="text-center text-lg font-medium text-gray-700">
              {game.score.period}
            </div>
          )}

          {game.marketId && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h3 className="text-lg font-semibold mb-4">Markets</h3>
              <div className="text-gray-500">Market ID: {game.marketId}</div>
              {/* Market data will be displayed here */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}