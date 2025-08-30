import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  boolean,
  real,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  kibblePoints: integer("kibble_points").notNull().default(0),
  totalReports: integer("total_reports").notNull().default(0),
  totalValidations: integer("total_validations").notNull().default(0),
  validationAccuracy: real("validation_accuracy").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const reports = pgTable("reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  location: text("location").notNull(),
  description: text("description").notNull(),
  incidentType: varchar("incident_type"),
  aiClassification: text("ai_classification"),
  latitude: real("latitude"),
  longitude: real("longitude"),
  status: varchar("status").default("pending"), // pending, validated, disputed
  validationCount: integer("validation_count").default(0),
  positiveValidations: integer("positive_validations").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const validations = pgTable("validations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  reportId: varchar("report_id").notNull().references(() => reports.id),
  isLegitimate: boolean("is_legitimate").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const badges = pgTable("badges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  description: text("description").notNull(),
  icon: varchar("icon").notNull(),
  requirement: text("requirement").notNull(),
  pointsRequired: integer("points_required"),
  reportsRequired: integer("reports_required"),
  validationsRequired: integer("validations_required"),
  accuracyRequired: real("accuracy_required"),
});

export const userBadges = pgTable("user_badges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  badgeId: varchar("badge_id").notNull().references(() => badges.id),
  earnedAt: timestamp("earned_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  reports: many(reports),
  validations: many(validations),
  userBadges: many(userBadges),
}));

export const reportsRelations = relations(reports, ({ one, many }) => ({
  user: one(users, {
    fields: [reports.userId],
    references: [users.id],
  }),
  validations: many(validations),
}));

export const validationsRelations = relations(validations, ({ one }) => ({
  user: one(users, {
    fields: [validations.userId],
    references: [users.id],
  }),
  report: one(reports, {
    fields: [validations.reportId],
    references: [reports.id],
  }),
}));

export const badgesRelations = relations(badges, ({ many }) => ({
  userBadges: many(userBadges),
}));

export const userBadgesRelations = relations(userBadges, ({ one }) => ({
  user: one(users, {
    fields: [userBadges.userId],
    references: [users.id],
  }),
  badge: one(badges, {
    fields: [userBadges.badgeId],
    references: [badges.id],
  }),
}));

// Insert schemas
export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  userId: true,
  validationCount: true,
  positiveValidations: true,
  status: true,
  createdAt: true,
}).extend({
  location: z.string().min(1, "Location is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  incidentType: z.string().min(1, "Incident type is required"),
});

export const insertValidationSchema = createInsertSchema(validations).omit({
  id: true,
  userId: true,
  createdAt: true,
});

export const insertBadgeSchema = createInsertSchema(badges).omit({
  id: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Validation = typeof validations.$inferSelect;
export type InsertValidation = z.infer<typeof insertValidationSchema>;
export type Badge = typeof badges.$inferSelect;
export type InsertBadge = z.infer<typeof insertBadgeSchema>;
export type UserBadge = typeof userBadges.$inferSelect;

// Leaderboard type
export type LeaderboardUser = {
  id: string;
  firstName: string | null;
  lastName: string | null;
  profileImageUrl: string | null;
  kibblePoints: number;
  totalReports: number;
  totalValidations: number;
  validationAccuracy: number;
  badges: Badge[];
  rank: number;
};
