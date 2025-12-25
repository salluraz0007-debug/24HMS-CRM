import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === USERS ===
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(), // Will be used as Email/Mobile for login
  password: text("password").notNull(),
  role: text("role", { enum: ["super_admin", "admin", "client", "worker"] }).notNull(),
  name: text("name").notNull(),
  mobile: text("mobile").notNull(),
  email: text("email"),
  status: text("status", { enum: ["active", "inactive", "banned"] }).default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === WORKER PROFILES ===
export const workers = pgTable("workers", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  jobType: text("job_type").notNull(), // e.g., Maid, Nanny, Cook
  location: text("location").notNull(),
  photoUrl: text("photo_url"),
  aadhaarFrontUrl: text("aadhaar_front_url"),
  aadhaarBackUrl: text("aadhaar_back_url"),
  verificationStatus: text("verification_status", { enum: ["pending", "verified", "rejected"] }).default("pending"),
  backgroundReportUrl: text("background_report_url"),
  backgroundReportStatus: text("background_report_status", { enum: ["green", "yellow", "red", "none"] }).default("none"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === CLIENT PROFILES ===
export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  requirements: text("requirements"),
  address: text("address"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === VIDEO INTERVIEW ACCESS ===
export const videoAccess = pgTable("video_access", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").references(() => users.id).notNull(),
  workerId: integer("worker_id").references(() => users.id).notNull(),
  roomName: text("room_name").notNull(),
  isAllowed: boolean("is_allowed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
});

// === LOGS (IVR / SYSTEM) ===
export const systemLogs = pgTable("system_logs", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // IVR, WhatsApp, System
  description: text("description").notNull(),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === SCHEMAS ===
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertWorkerSchema = createInsertSchema(workers).omit({ id: true, createdAt: true });
export const insertClientSchema = createInsertSchema(clients).omit({ id: true, createdAt: true });
export const insertVideoAccessSchema = createInsertSchema(videoAccess).omit({ id: true, createdAt: true });
export const insertLogSchema = createInsertSchema(systemLogs).omit({ id: true, createdAt: true });

// === TYPES ===
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Worker = typeof workers.$inferSelect;
export type InsertWorker = z.infer<typeof insertWorkerSchema>;
export type Client = typeof clients.$inferSelect;
export type VideoAccess = typeof videoAccess.$inferSelect;
export type SystemLog = typeof systemLogs.$inferSelect;

export type LoginRequest = {
  username: string;
  password: string;
};

export type WorkerProfileRequest = InsertWorker;
