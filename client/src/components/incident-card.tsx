import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface IncidentCardProps {
  report: {
    id: string;
    incidentType: string;
    location: string;
    createdAt: string;
    description: string;
  };
}

export default function IncidentCard({ report }: IncidentCardProps) {
  const getIncidentIcon = (type: string) => {
    const icons: Record<string, string> = {
      bike_theft: "🚲",
      car_break_in: "🚗",
      burglary: "🏠",
      suspicious_activity: "👤",
    };
    return icons[type] || "🚨";
  };

  const getIncidentLabel = (type: string) => {
    const labels: Record<string, string> = {
      bike_theft: "Bike Theft",
      car_break_in: "Car Break-in",
      burglary: "Burglary",
      suspicious_activity: "Suspicious Activity",
    };
    return labels[type] || "Incident";
  };

  const getRiskLevel = () => {
    // Mock risk calculation - in production, this would be based on clustering/ML
    const riskLevels = ["Low Risk", "Medium Risk", "High Risk"];
    return riskLevels[Math.floor(Math.random() * riskLevels.length)];
  };

  const getRiskColor = (risk: string) => {
    if (risk.includes("High")) return "bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300";
    if (risk.includes("Medium")) return "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300";
    return "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300";
  };

  const risk = getRiskLevel();
  const timeAgo = new Date(report.createdAt).toLocaleDateString();

  return (
    <div className="border border-border rounded-xl p-4 hover:bg-accent/50 transition-colors" data-testid={`incident-card-${report.id}`}>
      <div className="flex items-center space-x-3 mb-2">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-sm">
          {getIncidentIcon(report.incidentType)}
        </div>
        <div className="flex-1">
          <div className="font-medium text-sm text-card-foreground" data-testid={`incident-type-${report.id}`}>
            {getIncidentLabel(report.incidentType)}
          </div>
          <div className="text-xs text-muted-foreground" data-testid={`incident-time-${report.id}`}>
            {timeAgo}
          </div>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mb-2" data-testid={`incident-location-${report.id}`}>
        📍 {report.location}
      </p>
      <div className="flex items-center justify-between">
        <Badge variant="outline" className={`text-xs ${getRiskColor(risk)}`} data-testid={`incident-risk-${report.id}`}>
          {risk}
        </Badge>
        <Button variant="link" className="text-xs text-blue-600 hover:text-blue-700 font-medium p-0 h-auto" data-testid={`button-view-${report.id}`}>
          View
        </Button>
      </div>
    </div>
  );
}
