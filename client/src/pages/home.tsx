import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import GameStats from "@/components/game-stats";

export default function Home() {
  const { user, isLoading } = useAuth();
  
  const { data: userBadges } = useQuery({
    queryKey: [`/api/users/${user?.id}/badges`],
    enabled: !!user?.id,
  });

  const { data: userRank } = useQuery<{ rank: number }>({
    queryKey: [`/api/users/${user?.id}/rank`],
    enabled: !!user?.id,
  });

  // Debug: Show loading state while auth is loading
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 animate-pulse">
            🐾
          </div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Debug: Add simple visible content to test
  return (
    <div className="min-h-screen bg-white text-black p-8">
      <div className="max-w-4xl mx-auto pt-24">
        <h1 className="text-4xl font-bold mb-8 text-black">
          🐾 Welcome to Watchdog, {(user as any)?.firstName || 'Guardian'}!
        </h1>
        
        <div className="bg-blue-100 p-8 rounded-lg mb-8">
          <h2 className="text-2xl font-bold mb-4 text-black">Your Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded text-center">
              <div className="text-2xl mb-2">🦴</div>
              <div className="text-xl font-bold">{(user as any)?.kibblePoints || 0}</div>
              <div className="text-sm">Kibble Points</div>
            </div>
            <div className="bg-white p-4 rounded text-center">
              <div className="text-2xl mb-2">📍</div>
              <div className="text-xl font-bold">{(user as any)?.totalReports || 0}</div>
              <div className="text-sm">Reports</div>
            </div>
            <div className="bg-white p-4 rounded text-center">
              <div className="text-2xl mb-2">✅</div>
              <div className="text-xl font-bold">{(user as any)?.totalValidations || 0}</div>
              <div className="text-sm">Validations</div>
            </div>
            <div className="bg-white p-4 rounded text-center">
              <div className="text-2xl mb-2">🏆</div>
              <div className="text-xl font-bold">#{(userRank as any)?.rank || '?'}</div>
              <div className="text-sm">Rank</div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link href="/woof">
            <div className="bg-blue-500 hover:bg-blue-600 text-white p-6 rounded-xl text-center cursor-pointer">
              <div className="text-3xl mb-2">🐺</div>
              <div className="font-bold">Woof!</div>
              <div className="text-sm">Report Incident</div>
            </div>
          </Link>
          <Link href="/sniff">
            <div className="bg-yellow-500 hover:bg-yellow-600 text-white p-6 rounded-xl text-center cursor-pointer">
              <div className="text-3xl mb-2">👃</div>
              <div className="font-bold">Sniff</div>
              <div className="text-sm">Validate Reports</div>
            </div>
          </Link>
          <Link href="/protect">
            <div className="bg-orange-500 hover:bg-orange-600 text-white p-6 rounded-xl text-center cursor-pointer">
              <div className="text-3xl mb-2">🛡️</div>
              <div className="font-bold">Protect</div>
              <div className="text-sm">Safety Map</div>
            </div>
          </Link>
          <Link href="/leaderboard">
            <div className="bg-purple-500 hover:bg-purple-600 text-white p-6 rounded-xl text-center cursor-pointer">
              <div className="text-3xl mb-2">🏆</div>
              <div className="font-bold">Leaderboard</div>
              <div className="text-sm">Pack Rankings</div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
