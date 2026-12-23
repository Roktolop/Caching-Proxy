import { RedisCache } from './cache/redisCache.js';

const cache = new RedisCache();
await cache.connect();

// A key that does NOT belong to the proxy (no "proxy:" prefix)
await cache.redisClient.set('other', '123');

// 1. Nothing saved yet
console.log('1.', await cache.get('a'));        // null

// 2. Save two entries and read one back
await cache.set('a', { hello: 'world' });
await cache.set('b', { number: 42 });
console.log('2.', await cache.get('a'));        // { hello: 'world' }

// 3. Clear the proxy's cache
await cache.clear();
console.log('3.', await cache.get('a'));        // null
console.log('3.', await cache.get('b'));        // null

// 4. The other key must still exist
console.log('4.', await cache.redisClient.get('other'));   // 123

// Clean up the test key
await cache.redisClient.del('other');

await cache.close();