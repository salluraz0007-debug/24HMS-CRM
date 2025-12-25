import { storage } from "./storage";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

export async function seed() {
  const adminEmail = "mrsalmanraz@gmail.com";
  try {
    const existing = await storage.getUserByUsername(adminEmail);
    if (!existing) {
      console.log("Seeding Super Admin...");
      const password = await hashPassword("8851132624"); // Phone as password
      await storage.createUser({
        username: adminEmail,
        password,
        role: "super_admin",
        name: "Salman Raz",
        mobile: "8851132624",
        email: adminEmail,
        status: "active"
      });
      console.log("Super Admin created.");
    } else {
      console.log("Super Admin already exists.");
    }
  } catch (err) {
    console.error("Seeding failed:", err);
  }
}
