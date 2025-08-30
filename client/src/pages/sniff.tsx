import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useAuth } from "@/hooks/useAuth";

export default function Sniff() {
  const [currentReport, setCurrentReport] = useState<any>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { data: validationReport, isLoading, refetch } = useQuery({
    queryKey: ["/api/reports/validate"],
    refetchOnMount: true,
  });

  const { data: userValidations } = useQuery<any[]>({
    queryKey: [`/api/users/${user?.id}/validations`],
    enabled: !!user?.id,
  });

  const validateMutation = useMutation({
    mutationFn: async (data: { reportId: string; isLegitimate: boolean }) => {
      const response = await apiRequest("POST", "/api/validations", data);
      return await response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Validation Submitted! 🎉",
        description: `${data.message} ${data.newBadges?.length ? `You earned ${data.newBadges.length} new badges!` : ''}`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      refetch(); // Get next report to validate
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to submit validation. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleValidation = (isLegitimate: boolean) => {
    if (!validationReport?.id) return;
    
    validateMutation.mutate({
      reportId: validationReport.id,
      isLegitimate,
    });
  };

  const skipValidation = () => {
    refetch();
  };

  const getIncidentIcon = (type: string) => {
    const icons: Record<string, string> = {
      bike_theft: "🚲",
      car_break_in: "🚗",
      burglary: "🏠",
      suspicious_activity: "👤",
    };
    return icons[type] || "🚨";
  };

  const calculateValidationStats = () => {
    if (!userValidations) return { correct: 0, total: 0, accuracy: 0 };
    
    const total = userValidations.length;
    // For demo purposes, assume 87% accuracy
    const accuracy = (user as any)?.validationAccuracy || 0;
    const correct = Math.round(total * accuracy);
    
    return { correct, total, accuracy: accuracy * 100 };
  };

  const stats = calculateValidationStats();

  return (
    <div className="min-h-screen bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              👃
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Sniff Out the Truth</h1>
            <p className="text-xl text-muted-foreground">Help validate community reports and earn points for accurate assessments</p>
          </div>

          <Card className="bg-card rounded-3xl shadow-xl border border-border">
            <CardContent className="p-8">
              {isLoading ? (
                <div className="text-center py-12">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 animate-pulse">
                    👃
                  </div>
                  <p className="text-muted-foreground">Finding a report to validate...</p>
                </div>
              ) : !validationReport ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">All Caught Up!</h3>
                  <p className="text-muted-foreground mb-6">No reports available for validation right now. Check back later for more opportunities to earn points!</p>
                  <Button onClick={() => refetch()} data-testid="button-refresh">
                    🔄 Check Again
                  </Button>
                </div>
              ) : (
                <>
                  {/* Validation Task */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-card-foreground">Validation Task</h3>
                      <div className="bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium">
                        +5 Points Available
                      </div>
                    </div>

                    <div className="bg-muted/30 rounded-2xl p-6 mb-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-xl">
                          {getIncidentIcon(validationReport.incidentType)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-semibold text-card-foreground capitalize">
                              {validationReport.incidentType?.replace('_', ' ') || 'Incident'} Report
                            </h4>
                            {validationReport.aiClassification && (
                              <span className="bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 px-2 py-1 rounded text-xs font-medium">
                                AI Classified
                              </span>
                            )}
                          </div>
                          <p className="text-muted-foreground mb-3" data-testid="report-description">
                            {validationReport.description}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span data-testid="report-location">📍 {validationReport.location}</span>
                            <span data-testid="report-time">
                              ⏰ {new Date(validationReport.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-card-foreground mb-4 text-center">
                        Does this report seem legitimate and accurate? 🤔
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <Button
                          onClick={() => handleValidation(true)}
                          disabled={validateMutation.isPending}
                          className="bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                          data-testid="button-validate-positive"
                        >
                          <span className="mr-2">✅</span>
                          Yes, Legitimate
                        </Button>
                        <Button
                          onClick={() => handleValidation(false)}
                          disabled={validateMutation.isPending}
                          className="bg-red-500 hover:bg-red-600 text-white px-6 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                          data-testid="button-validate-negative"
                        >
                          <span className="mr-2">❌</span>
                          Seems Suspicious
                        </Button>
                      </div>
                    </div>

                    <div className="text-center">
                      <Button
                        variant="link"
                        onClick={skipValidation}
                        className="text-muted-foreground hover:text-foreground font-medium"
                        data-testid="button-skip-validation"
                      >
                        Skip This Validation →
                      </Button>
                    </div>
                  </div>
                </>
              )}

              {/* Validation Stats */}
              <div className="bg-muted/20 rounded-2xl p-6 border-t border-border">
                <h3 className="font-semibold text-card-foreground mb-4 flex items-center">
                  <span className="mr-2">📊</span>
                  Your Validation Stats
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600" data-testid="stats-correct">{stats.correct}</div>
                    <div className="text-sm text-muted-foreground">Correct</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-500" data-testid="stats-total">{stats.total}</div>
                    <div className="text-sm text-muted-foreground">Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600" data-testid="stats-accuracy">{stats.accuracy.toFixed(1)}%</div>
                    <div className="text-sm text-muted-foreground">Accuracy</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
