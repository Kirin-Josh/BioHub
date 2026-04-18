import mongoose from "mongoose";
import { env } from "../../config/env.js";

export async function connectMongo(): Promise<void> {
  if (!env.mongoUri) {
    console.warn("[biohub] MONGODB_URI is not set; API will run without MongoDB.");
    return;
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(env.mongoUri);
  console.log("[biohub] MongoDB connected");
}
