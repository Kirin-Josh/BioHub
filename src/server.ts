import "dotenv/config";
import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { connectMongo } from "./shared/database/mongodb.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "biohub-api" });
});

async function main() {
  await connectMongo();
  app.listen(env.port, () => {
    console.log(`[biohub] http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
