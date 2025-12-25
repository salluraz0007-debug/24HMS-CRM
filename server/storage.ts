import { db } from "./db";
import {
  users, workers, clients, videoAccess, systemLogs,
  type User, type InsertUser, type Worker, type InsertWorker,
  type Client, type VideoAccess, type SystemLog
} from "@shared/schema";
import { eq } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  sessionStore: session.Store;
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Workers
  getWorkers(): Promise<Worker[]>;
  getWorker(id: number): Promise<Worker | undefined>;
  getWorkerByUserId(userId: number): Promise<Worker | undefined>;
  createWorker(worker: InsertWorker): Promise<Worker>;
  updateWorker(id: number, updates: Partial<InsertWorker>): Promise<Worker>;

  // Video Access
  createVideoAccess(access: any): Promise<VideoAccess>;
  getVideoAccess(clientId: number): Promise<VideoAccess[]>;

  // Logs
  getLogs(): Promise<SystemLog[]>;
  createLog(log: any): Promise<SystemLog>;
}

export class DatabaseStorage implements IStorage {
  public sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getWorkers(): Promise<Worker[]> {
    return await db.select().from(workers);
  }

  async getWorker(id: number): Promise<Worker | undefined> {
    const [worker] = await db.select().from(workers).where(eq(workers.id, id));
    return worker;
  }

  async getWorkerByUserId(userId: number): Promise<Worker | undefined> {
    const [worker] = await db.select().from(workers).where(eq(workers.userId, userId));
    return worker;
  }

  async createWorker(worker: InsertWorker): Promise<Worker> {
    const [newWorker] = await db.insert(workers).values(worker).returning();
    return newWorker;
  }

  async updateWorker(id: number, updates: Partial<InsertWorker>): Promise<Worker> {
    const [updated] = await db.update(workers).set(updates).where(eq(workers.id, id)).returning();
    return updated;
  }

  async createVideoAccess(access: any): Promise<VideoAccess> {
    const [newAccess] = await db.insert(videoAccess).values(access).returning();
    return newAccess;
  }

  async getVideoAccess(clientId: number): Promise<VideoAccess[]> {
    return await db.select().from(videoAccess).where(eq(videoAccess.clientId, clientId));
  }

  async getLogs(): Promise<SystemLog[]> {
    return await db.select().from(systemLogs);
  }

  async createLog(log: any): Promise<SystemLog> {
    const [newLog] = await db.insert(systemLogs).values(log).returning();
    return newLog;
  }
}

export const storage = new DatabaseStorage();
