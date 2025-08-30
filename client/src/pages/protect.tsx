import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import IncidentCard from "@/components/incident-card";

export default function Protect() {
  const { data: mapIncidents } = useQuery<any[]>({
    queryKey: ["/api/map/incidents"],
  });

  const { data: recentReports } = useQuery<any[]>({
    queryKey: ["/api/reports"],
  });

  const handleAcknowledgeAlert = () => {
    // TODO: Implement hotspot alert acknowledgment logic
    console.log("Hotspot alert acknowledged");
  };

  return (
    <div className="min-h-screen bg-muted/20 py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
            🛡️
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Protect Mode - Live Safety Map</h1>
          <p className="text-xl text-muted-foreground">Stay aware of incident patterns and hotspots in your area</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Map Container */}
          <div className="lg:col-span-3">
            <Card className="bg-card rounded-3xl shadow-xl border border-border overflow-hidden">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-card-foreground">Live Incident Heatmap</h3>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Low Risk</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Medium Risk</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <span className="text-sm text-muted-foreground">High Risk</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Map Placeholder - TODO: Implement Mapbox integration */}
              <div className="relative h-96 bg-gradient-to-br from-blue-100 to-purple-200 dark:from-blue-900 dark:to-purple-900">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-4">🗺️</div>
                    <p className="text-lg font-medium text-gray-700 dark:text-gray-300">Interactive Mapbox Heatmap</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Integration with real-time incident data</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                      {(mapIncidents as any)?.length || 0} incidents plotted
                    </p>
                  </div>
                </div>
                
                {/* Mock Hotspot Alert */}
                <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-xl shadow-lg pulse-effect">
                  <div className="flex items-center space-x-2">
                    <span>⚠️</span>
                    <span className="font-semibold">High Risk Zone Detected</span>
                  </div>
                </div>
                
                <div className="absolute bottom-4 right-4">
                  <Button
                    onClick={handleAcknowledgeAlert}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl font-semibold shadow-lg"
                    data-testid="button-acknowledge-alert"
                  >
                    <span className="mr-2">👀</span>
                    Acknowledge Alert (+3 Points)
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Incidents Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-card rounded-3xl shadow-xl border border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold text-card-foreground mb-6 flex items-center">
                  <span className="mr-2">📍</span>
                  Recent Incidents
                </h3>

                <div className="space-y-4">
                  {recentReports?.slice(0, 6).map((report: any) => (
                    <IncidentCard key={report.id} report={report} />
                  )) || (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-2">📍</div>
                      <p className="text-muted-foreground">No recent incidents</p>
                    </div>
                  )}
                </div>

                {/* Alert Preferences */}
                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="font-semibold text-card-foreground mb-4 text-sm">Alert Preferences</h4>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <Checkbox defaultChecked className="mr-3" data-testid="checkbox-high-risk" />
                      <span className="text-sm text-card-foreground">High Risk Zones</span>
                    </label>
                    <label className="flex items-center">
                      <Checkbox defaultChecked className="mr-3" data-testid="checkbox-nearby" />
                      <span className="text-sm text-card-foreground">Nearby Incidents</span>
                    </label>
                    <label className="flex items-center">
                      <Checkbox className="mr-3" data-testid="checkbox-weekly" />
                      <span className="text-sm text-card-foreground">Weekly Summaries</span>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
