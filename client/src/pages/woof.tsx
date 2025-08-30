import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertReportSchema, type InsertReport } from "@shared/schema";
import { isUnauthorizedError } from "@/lib/authUtils";

const incidentTypes = [
  { id: "bike_theft", icon: "🚲", label: "Bike Theft" },
  { id: "car_break_in", icon: "🚗", label: "Car Break-in" },
  { id: "burglary", icon: "🏠", label: "Burglary" },
  { id: "suspicious_activity", icon: "👤", label: "Suspicious Activity" },
];

export default function Woof() {
  const [selectedType, setSelectedType] = useState<string>("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: userBadges } = useQuery<any[]>({
    queryKey: ["/api/badges"],
  });

  const form = useForm<InsertReport>({
    resolver: zodResolver(insertReportSchema),
    defaultValues: {
      location: "",
      description: "",
      incidentType: "",
      latitude: undefined,
      longitude: undefined,
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: InsertReport) => {
      const response = await apiRequest("POST", "/api/reports", data);
      return await response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Report Submitted! 🎉",
        description: `${data.message} ${data.newBadges?.length ? `You earned ${data.newBadges.length} new badges!` : ''}`,
      });
      form.reset();
      setSelectedType("");
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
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
        description: "Failed to submit report. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGetCurrentLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          form.setValue("latitude", position.coords.latitude);
          form.setValue("longitude", position.coords.longitude);
          form.setValue("location", `${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`);
          toast({
            title: "Location captured! 📍",
            description: "Your current location has been added to the report.",
          });
        },
        (error) => {
          toast({
            title: "Location Error",
            description: "Could not get your location. Please enter it manually.",
            variant: "destructive",
          });
        }
      );
    } else {
      toast({
        title: "Location Not Supported",
        description: "Geolocation is not supported by your browser.",
        variant: "destructive",
      });
    }
  };

  const onSubmit = (data: InsertReport) => {
    submitMutation.mutate({
      ...data,
      incidentType: selectedType,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-card dark:to-muted py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
              🐺
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Woof! Report an Incident</h1>
            <p className="text-xl text-muted-foreground">Help keep your community safe by reporting suspicious activity</p>
          </div>

          <Card className="bg-card rounded-3xl shadow-xl border border-border">
            <CardContent className="p-8">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Location Input */}
                <div className="space-y-2">
                  <Label className="flex items-center text-lg font-semibold text-card-foreground">
                    <span className="mr-2">📍</span>
                    Location
                  </Label>
                  <Input
                    {...form.register("location")}
                    placeholder="Enter address or use current location..."
                    className="w-full px-4 py-3 rounded-xl"
                    data-testid="input-location"
                  />
                  <Button
                    type="button"
                    variant="link"
                    onClick={handleGetCurrentLocation}
                    className="flex items-center text-blue-600 hover:text-blue-700 font-medium p-0"
                    data-testid="button-current-location"
                  >
                    📍 Use My Current Location
                  </Button>
                  {form.formState.errors.location && (
                    <p className="text-red-500 text-sm">{form.formState.errors.location.message}</p>
                  )}
                </div>

                {/* Incident Type */}
                <div className="space-y-2">
                  <Label className="flex items-center text-lg font-semibold text-card-foreground">
                    <span className="mr-2">🚨</span>
                    Incident Type
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {incidentTypes.map((type) => (
                      <Button
                        key={type.id}
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setSelectedType(type.id);
                          form.setValue("incidentType", type.id);
                        }}
                        className={`p-4 h-auto rounded-xl border-2 transition-all duration-200 text-left ${
                          selectedType === type.id
                            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                            : "border-border hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        }`}
                        data-testid={`button-incident-${type.id}`}
                      >
                        <div className="text-2xl mb-1">{type.icon}</div>
                        <div className="font-medium">{type.label}</div>
                      </Button>
                    ))}
                  </div>
                  {form.formState.errors.incidentType && (
                    <p className="text-red-500 text-sm">{form.formState.errors.incidentType.message}</p>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label className="flex items-center text-lg font-semibold text-card-foreground">
                    <span className="mr-2">📝</span>
                    Description
                  </Label>
                  <Textarea
                    {...form.register("description")}
                    rows={4}
                    placeholder="Describe what happened... (AI will help categorize this automatically)"
                    className="w-full px-4 py-3 rounded-xl resize-none"
                    data-testid="textarea-description"
                  />
                  {form.formState.errors.description && (
                    <p className="text-red-500 text-sm">{form.formState.errors.description.message}</p>
                  )}
                </div>

                {/* AI Analysis Preview */}
                <div className="bg-muted/50 rounded-xl p-4 border-l-4 border-blue-500">
                  <div className="flex items-center mb-2">
                    <span className="mr-2">🤖</span>
                    <span className="font-semibold text-muted-foreground">AI Analysis</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Our AI will automatically analyze your description to categorize the incident and detect patterns in your area.</p>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                  data-testid="button-submit-report"
                >
                  <span className="mr-2">🚀</span>
                  {submitMutation.isPending ? "Submitting..." : "Submit Report & Earn 10 Kibble Points!"}
                </Button>
              </form>

              {/* Recent Rewards */}
              {userBadges && userBadges.length > 0 && (
                <div className="mt-8 pt-6 border-t border-border">
                  <h3 className="font-semibold text-card-foreground mb-4 flex items-center">
                    <span className="mr-2">🎁</span>
                    Your Latest Badges
                  </h3>
                  <div className="space-y-2">
                    {userBadges.slice(0, 3).map((badge: any) => (
                      <div key={badge.id} className="flex items-center justify-between bg-yellow-50 dark:bg-yellow-900/20 px-3 py-2 rounded-lg">
                        <span className="text-sm flex items-center">
                          <span className="mr-2">{badge.icon}</span>
                          {badge.name}
                        </span>
                        <span className="text-xs bg-yellow-200 dark:bg-yellow-800 px-2 py-1 rounded">Badge!</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
