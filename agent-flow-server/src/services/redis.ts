import { createClient } from "redis";
import { logger } from "../utils/logger";

class RedisService {
  private client;

  constructor() {
    this.client = createClient({
      url: process.env.REDIS_URL || ""
    });

    this.client.on("error", (err) => {
      logger.error({ err }, "Redis connection error");
    });

    this.client.on("connect", () => {
      logger.info("Redis connected");
    });

    this.client.connect();
  }

  async set(key: string, value: any, expireInSeconds?: number): Promise<void> {
    const data = typeof value === "string" ? value : JSON.stringify(value);
    if (expireInSeconds) {
      await this.client.setEx(key, expireInSeconds, data);
    } else {
      await this.client.set(key, data);
    }
  }

  async get<T = any>(key: string): Promise<T | null> {
    const data = await this.client.get(key);
    if (!data) return null;
    try {
      return JSON.parse(data) as T;
    } catch {
      return data as unknown as T;
    }
  }

  async del(key: string): Promise<void> {
    await this.client.del(key);
  }

  async exists(key: string): Promise<boolean> {
    const res = await this.client.exists(key);
    return res === 1;
  }

  async disconnect(): Promise<void> {
    await this.client.quit();
  }
}

export const redisService = new RedisService();
