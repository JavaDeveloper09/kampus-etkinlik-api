import "dotenv/config";
import crypto from "node:crypto";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();

// 1. temizle (kullanıcılar da: yoksa ikinci çalıştırmada e-posta çakışır)
await Event.deleteMany({});
await User.deleteMany({});

// 2. seed kullanıcısı: parolası rastgele, veritabanında hash olarak
const passwordHash = await bcrypt.hash(crypto.randomBytes(16).toString("hex"), 10);
const owner = await User.create({
  name: "Seed Kullanıcısı",
  email: "seed@kampus.local",
  passwordHash,
});

// 3-4. bütün etkinliklere bu kullanıcıyı owner ver ve ekle
const created = await Event.insertMany(
  seedEvents.map((e) => ({ ...e, owner: owner._id })),
);
console.log(`1 kullanıcı ve ${created.length} etkinlik eklendi`);

await mongoose.disconnect();