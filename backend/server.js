import "dotenv/config";
import { createServer } from "node:http";
import { createApplication } from "./app.js";
import { connectDatabase } from "./config/database.js";
import { connectRedis } from "./config/redis.js";

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24) {
  throw new Error("Set JWT_SECRET to a long random value");
}

await connectDatabase();
const redis = await connectRedis();
const { app, io } = createApplication({ redis });
const server = createServer(app);
io.attach(server);

const port = process.env.PORT || 5000;
server.listen(port, () => console.log(`SocialSphere API running on port ${port}`));
