import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

export default function GameStats() {
  const { data: stats } = useQuery<{
    activeUsers: number;
    reports: number;
    badges: number;
    validations: number;
  }>({
    queryKey: ["/api/stats"],
  });

  if (!stats) return null;

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">🌟 Community Impact</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">See how our pack is making neighborhoods safer together</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <Card className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">🏃‍♂️</div>
              <div className="text-3xl font-bold text-foreground mb-1" data-testid="community-stats-active-users">
                {stats.activeUsers.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Active Players</div>
            </CardContent>
          </Card>
          
          <Card className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">📍</div>
              <div className="text-3xl font-bold text-foreground mb-1" data-testid="community-stats-reports">
                {stats.reports.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Reports Filed</div>
            </CardContent>
          </Card>
          
          <Card className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">🏅</div>
              <div className="text-3xl font-bold text-foreground mb-1" data-testid="community-stats-badges">
                {stats.badges.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Badges Earned</div>
            </CardContent>
          </Card>
          
          <Card className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">🛡️</div>
              <div className="text-3xl font-bold text-foreground mb-1" data-testid="community-stats-validations">
                {stats.validations.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Validations</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
