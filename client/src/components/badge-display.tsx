import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BadgeDisplayProps {
  badges: Array<{
    id: string;
    name: string;
    description: string;
    icon: string;
    requirement: string;
    pointsRequired?: number;
    reportsRequired?: number;
    validationsRequired?: number;
    accuracyRequired?: number;
  }>;
  userBadges?: string[]; // Array of earned badge IDs
}

export default function BadgeDisplay({ badges, userBadges = [] }: BadgeDisplayProps) {
  const getRequirementText = (badge: any) => {
    if (badge.pointsRequired) return `${badge.pointsRequired} points`;
    if (badge.reportsRequired) return `${badge.reportsRequired} reports`;
    if (badge.validationsRequired) return `${badge.validationsRequired} validations`;
    if (badge.accuracyRequired) return `${(badge.accuracyRequired * 100).toFixed(0)}% accuracy`;
    return badge.requirement;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {badges.map((badge) => {
        const isEarned = userBadges.includes(badge.id);
        return (
          <Card
            key={badge.id}
            className={`rounded-2xl transition-all duration-200 ${
              isEarned
                ? "bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-800 shadow-lg"
                : "bg-card hover:bg-accent/50 border border-border"
            }`}
            data-testid={`badge-${badge.id}`}
          >
            <CardContent className="p-4 text-center">
              <div className={`text-3xl mb-2 ${isEarned ? 'animate-pulse' : 'grayscale opacity-60'}`}>
                {badge.icon}
              </div>
              <div className={`font-medium text-sm mb-1 ${isEarned ? 'text-yellow-800 dark:text-yellow-200' : 'text-card-foreground'}`}>
                {badge.name}
              </div>
              <div className="text-xs text-muted-foreground">
                {getRequirementText(badge)}
              </div>
              {isEarned && (
                <Badge variant="outline" className="mt-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 border-yellow-300 dark:border-yellow-700">
                  Earned! ✨
                </Badge>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
