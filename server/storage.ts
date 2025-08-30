import {
  users,
  reports,
  validations,
  badges,
  userBadges,
  type User,
  type UpsertUser,
  type Report,
  type InsertReport,
  type Validation,
  type InsertValidation,
  type Badge,
  type InsertBadge,
  type UserBadge,
  type LeaderboardUser,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, and, isNull } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Report operations
  createReport(userId: string, report: InsertReport): Promise<Report>;
  getReports(): Promise<Report[]>;
  getReportById(id: string): Promise<Report | undefined>;
  getRandomUnvalidatedReport(userId: string): Promise<Report | undefined>;
  
  // Validation operations
  createValidation(userId: string, validation: InsertValidation): Promise<Validation>;
  getUserValidations(userId: string): Promise<Validation[]>;
  hasUserValidatedReport(userId: string, reportId: string): Promise<boolean>;
  
  // Points and badges
  updateUserPoints(userId: string, points: number): Promise<void>;
  updateUserStats(userId: string): Promise<void>;
  checkAndAwardBadges(userId: string): Promise<Badge[]>;
  getUserBadges(userId: string): Promise<Badge[]>;
  getAvailableBadges(): Promise<Badge[]>;
  createBadge(badge: InsertBadge): Promise<Badge>;
  
  // Leaderboard
  getLeaderboard(limit?: number): Promise<LeaderboardUser[]>;
  getUserRank(userId: string): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Report operations
  async createReport(userId: string, report: InsertReport): Promise<Report> {
    const [newReport] = await db
      .insert(reports)
      .values({
        ...report,
        userId,
      })
      .returning();
    
    // Update user stats
    await this.updateUserStats(userId);
    
    return newReport;
  }

  async getReports(): Promise<Report[]> {
    return await db
      .select()
      .from(reports)
      .orderBy(desc(reports.createdAt));
  }

  async getReportById(id: string): Promise<Report | undefined> {
    const [report] = await db.select().from(reports).where(eq(reports.id, id));
    return report;
  }

  async getRandomUnvalidatedReport(userId: string): Promise<Report | undefined> {
    // Get a random report that the user hasn't validated yet and isn't their own
    const [report] = await db
      .select()
      .from(reports)
      .leftJoin(validations, and(
        eq(validations.reportId, reports.id),
        eq(validations.userId, userId)
      ))
      .where(and(
        sql`${reports.userId} != ${userId}`,
        isNull(validations.id)
      ))
      .orderBy(sql`RANDOM()`)
      .limit(1);
    
    return report?.reports;
  }

  // Validation operations
  async createValidation(userId: string, validation: InsertValidation): Promise<Validation> {
    const [newValidation] = await db
      .insert(validations)
      .values({
        ...validation,
        userId,
      })
      .returning();

    // Update report validation counts
    if (validation.isLegitimate) {
      await db
        .update(reports)
        .set({
          validationCount: sql`${reports.validationCount} + 1`,
          positiveValidations: sql`${reports.positiveValidations} + 1`,
        })
        .where(eq(reports.id, validation.reportId));
    } else {
      await db
        .update(reports)
        .set({
          validationCount: sql`${reports.validationCount} + 1`,
        })
        .where(eq(reports.id, validation.reportId));
    }
    
    // Update user stats
    await this.updateUserStats(userId);
    
    return newValidation;
  }

  async getUserValidations(userId: string): Promise<Validation[]> {
    return await db
      .select()
      .from(validations)
      .where(eq(validations.userId, userId))
      .orderBy(desc(validations.createdAt));
  }

  async hasUserValidatedReport(userId: string, reportId: string): Promise<boolean> {
    const [validation] = await db
      .select()
      .from(validations)
      .where(and(
        eq(validations.userId, userId),
        eq(validations.reportId, reportId)
      ));
    
    return !!validation;
  }

  // Points and badges
  async updateUserPoints(userId: string, points: number): Promise<void> {
    await db
      .update(users)
      .set({
        kibblePoints: sql`${users.kibblePoints} + ${points}`,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async updateUserStats(userId: string): Promise<void> {
    // Update total reports
    const reportCount = await db
      .select({ count: sql<number>`count(*)` })
      .from(reports)
      .where(eq(reports.userId, userId));

    // Update total validations and accuracy
    const validationStats = await db
      .select({
        totalValidations: sql<number>`count(*)`,
        correctValidations: sql<number>`count(*) filter (where is_legitimate = true)`,
      })
      .from(validations)
      .where(eq(validations.userId, userId));

    const totalValidations = validationStats[0]?.totalValidations || 0;
    const accuracy = totalValidations > 0 
      ? (validationStats[0]?.correctValidations || 0) / totalValidations 
      : 0;

    await db
      .update(users)
      .set({
        totalReports: reportCount[0]?.count || 0,
        totalValidations,
        validationAccuracy: accuracy,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async checkAndAwardBadges(userId: string): Promise<Badge[]> {
    const user = await this.getUser(userId);
    if (!user) return [];

    const userBadgeIds = await db
      .select({ badgeId: userBadges.badgeId })
      .from(userBadges)
      .where(eq(userBadges.userId, userId));
    
    const earnedBadgeIds = new Set(userBadgeIds.map(ub => ub.badgeId));

    const availableBadges = await db
      .select()
      .from(badges);

    const newBadges: Badge[] = [];

    for (const badge of availableBadges) {
      if (earnedBadgeIds.has(badge.id)) continue;

      let qualifies = false;

      // Check qualification criteria
      if (badge.pointsRequired && (user.kibblePoints || 0) >= badge.pointsRequired) {
        qualifies = true;
      }
      if (badge.reportsRequired && (user.totalReports || 0) >= badge.reportsRequired) {
        qualifies = true;
      }
      if (badge.validationsRequired && (user.totalValidations || 0) >= badge.validationsRequired) {
        qualifies = true;
      }
      if (badge.accuracyRequired && (user.validationAccuracy || 0) >= badge.accuracyRequired) {
        qualifies = true;
      }

      if (qualifies) {
        await db.insert(userBadges).values({
          userId,
          badgeId: badge.id,
        });
        newBadges.push(badge);
      }
    }

    return newBadges;
  }

  async getUserBadges(userId: string): Promise<Badge[]> {
    const result = await db
      .select({
        id: badges.id,
        name: badges.name,
        description: badges.description,
        icon: badges.icon,
        requirement: badges.requirement,
        pointsRequired: badges.pointsRequired,
        reportsRequired: badges.reportsRequired,
        validationsRequired: badges.validationsRequired,
        accuracyRequired: badges.accuracyRequired,
      })
      .from(userBadges)
      .innerJoin(badges, eq(userBadges.badgeId, badges.id))
      .where(eq(userBadges.userId, userId));

    return result;
  }

  async getAvailableBadges(): Promise<Badge[]> {
    return await db.select().from(badges);
  }

  async createBadge(badge: InsertBadge): Promise<Badge> {
    const [newBadge] = await db
      .insert(badges)
      .values(badge)
      .returning();
    return newBadge;
  }

  // Leaderboard
  async getLeaderboard(limit: number = 50): Promise<LeaderboardUser[]> {
    const leaderboardUsers = await db
      .select({
        id: users.id,
        firstName: users.firstName,
        lastName: users.lastName,
        profileImageUrl: users.profileImageUrl,
        kibblePoints: users.kibblePoints,
        totalReports: users.totalReports,
        totalValidations: users.totalValidations,
        validationAccuracy: users.validationAccuracy,
      })
      .from(users)
      .orderBy(desc(users.kibblePoints))
      .limit(limit);

    // Get badges for each user
    const result: LeaderboardUser[] = [];
    for (let i = 0; i < leaderboardUsers.length; i++) {
      const user = leaderboardUsers[i];
      const userBadgesList = await this.getUserBadges(user.id);
      
      result.push({
        ...user,
        kibblePoints: user.kibblePoints || 0,
        totalReports: user.totalReports || 0,
        totalValidations: user.totalValidations || 0,
        validationAccuracy: user.validationAccuracy || 0,
        badges: userBadgesList,
        rank: i + 1,
      });
    }

    return result;
  }

  async getUserRank(userId: string): Promise<number> {
    const user = await this.getUser(userId);
    if (!user) return 0;

    const [rankResult] = await db
      .select({ rank: sql<number>`count(*) + 1` })
      .from(users)
      .where(sql`${users.kibblePoints} > ${user.kibblePoints}`);

    return rankResult?.rank || 1;
  }
}

export const storage = new DatabaseStorage();
