import { users, type User, type InsertUser } from "@shared/schema";
import session from "express-session";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  sessionStore: session.Store;
}

// Memory storage for development
export class MemStorage implements IStorage {
  private users: Map<number, User>;
  currentId: number;
  sessionStore: session.Store;

  constructor() {
    this.users = new Map();
    this.currentId = 1;
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
}

// Use MemStorage for development
export const storage = new MemStorage();

// To switch between storage implementations:
// 1. For development (default): 
//    export const storage = new MemStorage();
// 
// 2. For Prisma/PostgreSQL: 
//    First run: npx prisma generate
//    Then uncomment this code:
//    import { PrismaClient } from '@prisma/client'
//    const prisma = new PrismaClient()
//    export const storage = new PrismaStorage()
//
// 3. For Supabase (coming soon):
//    First set these environment variables:
//    - SUPABASE_URL
//    - SUPABASE_ANON_KEY
//    - USE_SUPABASE=true
//    Then:
//    export const storage = new SupabaseStorage();