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

  return (
    <div className="min-h-screen bg-background">
      {/* Welcome Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 pt-24">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 flex items-center justify-center text-3xl">
                🐾
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              Welcome back, {(user as any)?.firstName || 'Guardian'}! 🎯
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8">
              Ready to protect your community and earn more Kibble Points?
            </p>

            {/* User Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <Card className="bg-card/70 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-1">🦴</div>
                  <div className="text-xl font-bold text-foreground" data-testid="user-kibble-points">{(user as any)?.kibblePoints || 0}</div>
                  <div className="text-sm text-muted-foreground">Kibble Points</div>
                </CardContent>
              </Card>
              <Card className="bg-card/70 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-1">📍</div>
                  <div className="text-xl font-bold text-foreground" data-testid="user-reports">{(user as any)?.totalReports || 0}</div>
                  <div className="text-sm text-muted-foreground">Reports</div>
                </CardContent>
              </Card>
              <Card className="bg-card/70 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-1">✅</div>
                  <div className="text-xl font-bold text-foreground" data-testid="user-validations">{(user as any)?.totalValidations || 0}</div>
                  <div className="text-sm text-muted-foreground">Validations</div>
                </CardContent>
              </Card>
              <Card className="bg-card/70 backdrop-blur-sm">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-1">🏆</div>
                  <div className="text-xl font-bold text-foreground" data-testid="user-rank">#{(userRank as any)?.rank || '?'}</div>
                  <div className="text-sm text-muted-foreground">Rank</div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/woof">
                <Button className="w-full bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200" data-testid="button-woof">
                  <span className="mr-2">🐺</span>
                  Report Incident
                </Button>
              </Link>
              <Link href="/sniff">
                <Button className="w-full bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200" data-testid="button-sniff">
                  <span className="mr-2">👃</span>
                  Validate Reports
                </Button>
              </Link>
              <Link href="/protect">
                <Button className="w-full bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200" data-testid="button-protect">
                  <span className="mr-2">🛡️</span>
                  View Map
                </Button>
              </Link>
              <Link href="/leaderboard">
                <Button className="w-full bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200" data-testid="button-leaderboard">
                  <span className="mr-2">🏆</span>
                  Leaderboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <GameStats />
    </div>
  );
}
