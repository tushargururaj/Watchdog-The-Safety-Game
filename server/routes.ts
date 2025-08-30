import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertReportSchema, insertValidationSchema } from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Initialize badges if they don't exist
  app.get('/api/init-badges', async (req, res) => {
    try {
      const existingBadges = await storage.getAvailableBadges();
      if (existingBadges.length === 0) {
        // Initialize default badges
        const defaultBadges = [
          {
            name: "Rising Star",
            description: "Complete your first week of reporting",
            icon: "⭐",
            requirement: "First week active",
            pointsRequired: 50,
            reportsRequired: null,
            validationsRequired: null,
            accuracyRequired: null,
          },
          {
            name: "Detective",
            description: "File 10 incident reports",
            icon: "🔍",
            requirement: "10 reports filed",
            pointsRequired: null,
            reportsRequired: 10,
            validationsRequired: null,
            accuracyRequired: null,
          },
          {
            name: "Eagle Eye",
            description: "Complete 50 validations",
            icon: "👁️",
            requirement: "50 validations",
            pointsRequired: null,
            reportsRequired: null,
            validationsRequired: 50,
            accuracyRequired: null,
          },
          {
            name: "Guardian",
            description: "File 25 incident reports",
            icon: "🛡️",
            requirement: "25 reports filed",
            pointsRequired: null,
            reportsRequired: 25,
            validationsRequired: null,
            accuracyRequired: null,
          },
          {
            name: "Sharp Shooter",
            description: "Achieve 90% validation accuracy",
            icon: "🎯",
            requirement: "90% accuracy",
            pointsRequired: null,
            reportsRequired: null,
            validationsRequired: null,
            accuracyRequired: 0.9,
          },
          {
            name: "Champion",
            description: "Reach top 10 on leaderboard",
            icon: "🏆",
            requirement: "Top 10 ranking",
            pointsRequired: 1000,
            reportsRequired: null,
            validationsRequired: null,
            accuracyRequired: null,
          },
        ];

        // Insert badges using raw database operations
        for (const badge of defaultBadges) {
          await storage.createBadge(badge);
        }
      }
      res.json({ message: "Badges initialized" });
    } catch (error) {
      console.error("Error initializing badges:", error);
      res.status(500).json({ message: "Failed to initialize badges" });
    }
  });

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Report routes
  app.post('/api/reports', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertReportSchema.parse(req.body);
      
      // Mock AI classification (replace with actual Google NLP API)
      const aiClassification = `AI classified as: ${validatedData.incidentType}`;
      
      const report = await storage.createReport(userId, {
        ...validatedData,
        aiClassification,
      });
      
      // Award points for reporting
      await storage.updateUserPoints(userId, 10);
      
      // Check for new badges
      const newBadges = await storage.checkAndAwardBadges(userId);
      
      res.json({ 
        report, 
        pointsEarned: 10, 
        newBadges,
        message: "Report submitted successfully! +10 Kibble Points earned!" 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      console.error("Error creating report:", error);
      res.status(500).json({ message: "Failed to create report" });
    }
  });

  app.get('/api/reports', async (req, res) => {
    try {
      const reports = await storage.getReports();
      res.json(reports);
    } catch (error) {
      console.error("Error fetching reports:", error);
      res.status(500).json({ message: "Failed to fetch reports" });
    }
  });

  app.get('/api/reports/validate', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const report = await storage.getRandomUnvalidatedReport(userId);
      
      if (!report) {
        return res.json({ message: "No reports available for validation" });
      }
      
      res.json(report);
    } catch (error) {
      console.error("Error fetching report for validation:", error);
      res.status(500).json({ message: "Failed to fetch report for validation" });
    }
  });

  // Validation routes
  app.post('/api/validations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertValidationSchema.parse(req.body);
      
      // Check if user already validated this report
      const hasValidated = await storage.hasUserValidatedReport(userId, validatedData.reportId);
      if (hasValidated) {
        return res.status(400).json({ message: "You have already validated this report" });
      }
      
      const validation = await storage.createValidation(userId, validatedData);
      
      // Award points for validation
      await storage.updateUserPoints(userId, 5);
      
      // Check for new badges
      const newBadges = await storage.checkAndAwardBadges(userId);
      
      res.json({ 
        validation, 
        pointsEarned: 5, 
        newBadges,
        message: "Validation submitted! +5 Kibble Points earned!" 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ message: "Invalid input", errors: error.errors });
      }
      console.error("Error creating validation:", error);
      res.status(500).json({ message: "Failed to create validation" });
    }
  });

  // Badge routes
  app.get('/api/badges', async (req, res) => {
    try {
      const badges = await storage.getAvailableBadges();
      res.json(badges);
    } catch (error) {
      console.error("Error fetching badges:", error);
      res.status(500).json({ message: "Failed to fetch badges" });
    }
  });

  app.get('/api/users/:userId/badges', isAuthenticated, async (req, res) => {
    try {
      const { userId } = req.params;
      const badges = await storage.getUserBadges(userId);
      res.json(badges);
    } catch (error) {
      console.error("Error fetching user badges:", error);
      res.status(500).json({ message: "Failed to fetch user badges" });
    }
  });

  // Leaderboard routes
  app.get('/api/leaderboard', async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const leaderboard = await storage.getLeaderboard(limit);
      res.json(leaderboard);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  app.get('/api/users/:userId/rank', isAuthenticated, async (req, res) => {
    try {
      const { userId } = req.params;
      const rank = await storage.getUserRank(userId);
      res.json({ rank });
    } catch (error) {
      console.error("Error fetching user rank:", error);
      res.status(500).json({ message: "Failed to fetch user rank" });
    }
  });

  // Stats routes
  app.get('/api/stats', async (req, res) => {
    try {
      // Mock stats for now - in production, calculate from actual data
      const stats = {
        activeUsers: 2847,
        reports: 15293,
        badges: 487,
        validations: 8912,
      };
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Map data route (mock for Mapbox integration)
  app.get('/api/map/incidents', async (req, res) => {
    try {
      const reports = await storage.getReports();
      
      // Transform reports into map data format
      const mapData = reports
        .filter(report => report.latitude && report.longitude)
        .map(report => ({
          id: report.id,
          lat: report.latitude,
          lng: report.longitude,
          type: report.incidentType,
          severity: 'medium', // Could be calculated based on report clustering
          timestamp: report.createdAt,
        }));
      
      res.json(mapData);
    } catch (error) {
      console.error("Error fetching map incidents:", error);
      res.status(500).json({ message: "Failed to fetch map incidents" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
