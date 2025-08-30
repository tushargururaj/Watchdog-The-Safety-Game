import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import BadgeDisplay from "@/components/badge-display";

export default function Leaderboard() {
  const { user } = useAuth();
  
  const { data: leaderboard, isLoading } = useQuery<any[]>({
    queryKey: ["/api/leaderboard"],
  });

  const { data: availableBadges } = useQuery<any[]>({
    queryKey: ["/api/badges"],
  });

  const { data: userRank } = useQuery<{ rank: number }>({
    queryKey: [`/api/users/${user?.id}/rank`],
    enabled: !!user?.id,
  });

  const getInitials = (firstName: string | null, lastName: string | null) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase() || 'U';
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `#${rank}`;
  };

  const currentUserData = leaderboard?.find((player: any) => player.id === user?.id);
  const topThree = leaderboard?.slice(0, 3) || [];
  const otherPlayers = leaderboard?.slice(3) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-card dark:to-muted py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 animate-pulse">
              🏆
            </div>
            <p className="text-muted-foreground">Loading leaderboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 dark:from-card dark:to-muted py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              🏆
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Pack Rankings</h1>
            <p className="text-xl text-muted-foreground">Top community guardians making their neighborhoods safer</p>
          </div>

          <Card className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
            {/* Top 3 Winners */}
            <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 p-8">
              <div className="flex items-end justify-center space-x-8">
                {/* 2nd Place */}
                {topThree[1] && (
                  <div className="text-center">
                    <Avatar className="w-16 h-16 mx-auto mb-4">
                      <AvatarImage src={topThree[1].profileImageUrl} />
                      <AvatarFallback className="bg-gray-300 text-gray-800">
                        {getInitials(topThree[1].firstName, topThree[1].lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-white font-bold" data-testid="leaderboard-second-name">
                      {topThree[1].firstName || 'Guardian'}
                    </div>
                    <div className="text-purple-100 text-sm mb-2" data-testid="leaderboard-second-points">
                      {topThree[1].kibblePoints?.toLocaleString() || '0'} points
                    </div>
                    <div className="text-6xl">🥈</div>
                  </div>
                )}

                {/* 1st Place */}
                {topThree[0] && (
                  <div className="text-center transform scale-110">
                    <Avatar className="w-20 h-20 mx-auto mb-4">
                      <AvatarImage src={topThree[0].profileImageUrl} />
                      <AvatarFallback className="bg-yellow-400 text-yellow-900">
                        {getInitials(topThree[0].firstName, topThree[0].lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-white font-bold text-lg" data-testid="leaderboard-first-name">
                      {topThree[0].firstName || 'Champion'}
                    </div>
                    <div className="text-purple-100 mb-2" data-testid="leaderboard-first-points">
                      {topThree[0].kibblePoints?.toLocaleString() || '0'} points
                    </div>
                    <div className="text-7xl">🥇</div>
                    <div className="text-yellow-300 text-sm font-medium">Community Hero</div>
                  </div>
                )}

                {/* 3rd Place */}
                {topThree[2] && (
                  <div className="text-center">
                    <Avatar className="w-16 h-16 mx-auto mb-4">
                      <AvatarImage src={topThree[2].profileImageUrl} />
                      <AvatarFallback className="bg-orange-300 text-orange-900">
                        {getInitials(topThree[2].firstName, topThree[2].lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-white font-bold" data-testid="leaderboard-third-name">
                      {topThree[2].firstName || 'Guardian'}
                    </div>
                    <div className="text-purple-100 text-sm mb-2" data-testid="leaderboard-third-points">
                      {topThree[2].kibblePoints?.toLocaleString() || '0'} points
                    </div>
                    <div className="text-6xl">🥉</div>
                  </div>
                )}
              </div>
            </div>

            {/* Leaderboard List */}
            <div className="p-8">
              <div className="space-y-4">
                {otherPlayers.map((player: any, index: number) => {
                  const isCurrentUser = player.id === user?.id;
                  return (
                    <div
                      key={player.id}
                      className={`flex items-center space-x-4 p-4 rounded-2xl transition-colors ${
                        isCurrentUser
                          ? "bg-primary/10 border-2 border-primary/20"
                          : "bg-muted/20 hover:bg-muted/40"
                      }`}
                      data-testid={`leaderboard-player-${player.id}`}
                    >
                      <div className={`w-8 text-center font-bold ${isCurrentUser ? 'text-primary' : 'text-muted-foreground'}`}>
                        {player.rank}
                      </div>
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={player.profileImageUrl} />
                        <AvatarFallback className={`${
                          isCurrentUser 
                            ? "bg-gradient-to-br from-primary to-pink-500 text-white" 
                            : "bg-gradient-to-br from-blue-500 to-purple-500 text-white"
                        } font-bold`}>
                          {getInitials(player.firstName, player.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className={`font-semibold ${isCurrentUser ? 'text-primary' : 'text-card-foreground'}`}>
                          {isCurrentUser ? 'You' : (player.firstName || 'Guardian')}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {player.totalReports || 0} reports • {player.totalValidations || 0} validations
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {player.badges?.slice(0, 2).map((badge: any) => (
                          <Badge key={badge.id} variant="outline" className="text-xs">
                            {badge.icon} {badge.name}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-right">
                        <div className={`font-bold ${isCurrentUser ? 'text-primary' : 'text-card-foreground'}`} data-testid={`player-points-${player.id}`}>
                          {player.kibblePoints?.toLocaleString() || '0'}
                        </div>
                        <div className="text-sm text-muted-foreground">points</div>
                      </div>
                    </div>
                  );
                })}

                {/* Show current user if not in top players */}
                {currentUserData && currentUserData.rank > 10 && (
                  <>
                    <div className="text-center py-2">
                      <span className="text-muted-foreground">...</span>
                    </div>
                    <div className="flex items-center space-x-4 p-4 rounded-2xl bg-primary/10 border-2 border-primary/20">
                      <div className="w-8 text-center font-bold text-primary">
                        {currentUserData.rank}
                      </div>
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={currentUserData.profileImageUrl} />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-pink-500 text-white font-bold">
                          {getInitials(currentUserData.firstName, currentUserData.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="font-semibold text-primary">You</div>
                        <div className="text-sm text-muted-foreground">
                          {currentUserData.totalReports || 0} reports • {currentUserData.totalValidations || 0} validations
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {currentUserData.badges?.slice(0, 2).map((badge: any) => (
                          <Badge key={badge.id} variant="outline" className="text-xs">
                            {badge.icon} {badge.name}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary" data-testid="current-user-points">
                          {currentUserData.kibblePoints?.toLocaleString() || '0'}
                        </div>
                        <div className="text-sm text-muted-foreground">points</div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Card>

          {/* Badge Gallery */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">🏅 Available Badges</h3>
            {availableBadges && <BadgeDisplay badges={availableBadges} />}
          </div>
        </div>
      </div>
    </div>
  );
}
