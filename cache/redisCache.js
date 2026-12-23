import { createClient } from 'redis';

const PREFIX = 'proxy:';
const url = process.env.REDIS_URL ||'redis://localhost:6379';

export class RedisCache {
    constructor() {
        this.redisClient = createClient({ url: url });
        
        this.redisClient.on('error', (err) => {
            console.error('Redis client error: ', err.message);
        });
    }

    async connect() {
        await this.redisClient.connect();
        console.log('--Connected to Redis server.--');
    }

    async get(key, value, ttlSeconds = 60){
        const text = await this.redisClient.get(PREFIX + key);
        if (text === null) {
            return null;
        }
        return JSON.parse(text);

    }

    async set(key, value, ttlSeconds = 60) {
        const text = JSON.stringify(value);
        await this.redisClient.setEx(PREFIX + key, ttlSeconds, text);
    }

    async clear() {
        await this.redisClient.flushDb();
    }

    async close() {
        await this.redisClient.quit();
        console.log('--Disconnected from Redis server.--');
    }

}
