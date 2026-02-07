'use client';

import { useRouter } from 'next/navigation';

// Matches the leagues from your backend
const leagues = ['nfl', 'nba', 'nhl', 'mlb', 'cbb', 'cfb', 'mls'];

// Format league names for display
const formatLeagueName = (league: string) => {
  return league.toUpperCase();
};

export default function Home() {
  const router = useRouter();

const handleLeagueClick = (league: string) => {
  router.push(`/leagues/${league}`);
};

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Welcome to PolySense
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Select a league to view market insights
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {leagues.map((league) => (
            <button
              key={league}
              onClick={() => handleLeagueClick(league)}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 flex items-center justify-center h-32"
            >
              <span className="text-lg font-medium text-gray-800">
                {formatLeagueName(league)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}