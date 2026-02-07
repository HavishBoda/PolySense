'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Team } from '../../../../../shared/types';
import Link from 'next/link';

export default function LeaguePage() {
  const params = useParams();
  const league = params.league as string;

  // State for managing teams data, loading state, and errors
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data when component mounts or when league changes
  useEffect(() => {
    const fetchLeagueData = async () => {
      try {
        setLoading(true);
        // Make API call to your backend endpoint
        const response = await fetch(`http://localhost:3001/api/leagues/${league}`);
        
        // Check if the response is not ok (status code not in 200-299)
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }
        
        // Parse the JSON response
        const data = await response.json();
        setTeams(data);
        setError(null); // Clear any previous errors
      } catch (err) {
        // Handle any errors that occur during fetch
        console.error('Error fetching league data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch league data');
      } finally {
        // Always set loading to false when the operation is complete
        setLoading(false);
      }
    };

    fetchLeagueData();
  }, [league]); // Re-run effect when league changes

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <Link 
            href="/" 
            className="text-blue-600 hover:underline"
          >
            &larr; Back to Leagues
          </Link>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          {league.toUpperCase()} Markets
        </h1>

        {/* Loading state */}
        {loading && (
          <div className="text-center py-8">
            <p className="text-gray-600">Loading {league} data...</p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
            <p className="text-red-700">Error: {error}</p>
          </div>
        )}

        {/* Success state */}
        {!loading && !error && teams.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {teams.map((team) => (
              <div key={team.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-gray-800">
                  <Link href={`/leagues/${league}/${team.abbreviation}`}>
                    {team.name}
                  </Link>
                </h3>
                {/* You can add more team details here */}
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && teams.length === 0 && (
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-gray-600">No teams found for {league}.</p>
          </div>
        )}
        
      </div>
    </div>
  );
}