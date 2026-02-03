'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function LeaguePage() {
  const params = useParams();
  const league = params.league as string;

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
        
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-center text-gray-600">
            Markets for {league.toUpperCase()} will be displayed here
          </p>
        </div>
      </div>
    </div>
  );
}