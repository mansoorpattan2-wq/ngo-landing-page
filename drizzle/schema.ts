import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Campaigns table for storing NGO campaign information
 * Stores campaign metadata, funding goals, and progress
 */
export const campaigns = mysqlTable("campaigns", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  emoji: varchar("emoji", { length: 10 }).default("🌍"),
  raised: decimal("raised", { precision: 12, scale: 2 }).default("0").notNull(),
  goal: decimal("goal", { precision: 12, scale: 2 }).notNull(),
  urgency: mysqlEnum("urgency", ["Ongoing", "High Priority", "Urgent", "Critical"]).default("Ongoing").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Campaign = typeof campaigns.$inferSelect;
export type InsertCampaign = typeof campaigns.$inferInsert;

/**
 * Success Stories table for storing impact stories with images
 * Stores story content and S3 file references for images
 */
export const stories = mysqlTable("stories", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  imageUrl: text("imageUrl").notNull(), // S3 URL reference
  imageKey: varchar("imageKey", { length: 255 }), // S3 file key for reference
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Story = typeof stories.$inferSelect;
export type InsertStory = typeof stories.$inferInsert;

/**
 * Testimonials table for storing donor/volunteer testimonials
 * Stores quotes and attribution information
 */
export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  quote: text("quote").notNull(),
  author: varchar("author", { length: 255 }).notNull(),
  role: varchar("role", { length: 100 }).notNull(), // e.g., "Monthly Donor", "Volunteer"
  avatar: varchar("avatar", { length: 10 }).default("👤"), // Emoji avatar
  rating: int("rating").default(5), // 1-5 star rating
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

/**
 * Volunteers table for storing volunteer registrations
 * Tracks volunteer information and availability
 */
export const volunteers = mysqlTable("volunteers", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  skills: text("skills"),
  availability: varchar("availability", { length: 50 }), // e.g., "2-5", "5-10", "10-20", "20+"
  interests: text("interests"), // JSON array of interests
  status: mysqlEnum("status", ["pending", "approved", "active", "inactive"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Volunteer = typeof volunteers.$inferSelect;
export type InsertVolunteer = typeof volunteers.$inferInsert;

/**
 * Donations table for tracking donations
 * Stores donation records and metadata
 */
export const donations = mysqlTable("donations", {
  id: int("id").autoincrement().primaryKey(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  isRecurring: mysqlEnum("isRecurring", ["yes", "no"]).default("no").notNull(),
  isAnonymous: mysqlEnum("isAnonymous", ["yes", "no"]).default("no").notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed"]).default("pending").notNull(),
  stripePaymentId: varchar("stripePaymentId", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Donation = typeof donations.$inferSelect;
export type InsertDonation = typeof donations.$inferInsert;