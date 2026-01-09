const redis = require('redis');

// Create Redis client
const client = redis.createClient({
  socket: {
    host: 'localhost',
    port: 6379
  }
});

client.on('error', (err) => console.log('Redis Client Error', err));

// Simulate expensive database query
function expensiveDatabaseQuery(userId) {
  console.log(`   ⏳ Executing expensive query for user ${userId}...`);
  // Simulate database delay
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        id: userId,
        name: `User ${userId}`,
        email: `user${userId}@example.com`,
        data: `Some expensive data for user ${userId}`
      });
    }, 2000); // 2 second delay
  });
}

// Cache with Redis
async function getCachedUserData(userId) {
  const cacheKey = `user:data:${userId}`;
  
  try {
    // Try to get from cache first
    const cachedData = await client.get(cacheKey);
    
    if (cachedData) {
      console.log(`   ✅ Cache HIT for user ${userId}`);
      return JSON.parse(cachedData);
    }
    
    // Cache miss - fetch from database
    console.log(`   ❌ Cache MISS for user ${userId}`);
    const userData = await expensiveDatabaseQuery(userId);
    
    // Store in cache with 60 second expiration
    await client.setEx(cacheKey, 60, JSON.stringify(userData));
    console.log(`   💾 Data cached for 60 seconds`);
    
    return userData;
  } catch (error) {
    console.error('Cache error:', error);
    // Fallback to database if Redis fails
    return expensiveDatabaseQuery(userId);
  }
}

// Main function
async function main() {
  try {
    await client.connect();
    console.log('✅ Connected to Redis\n');
    console.log('=== Redis Caching Example ===\n');
    
    const userId = '12345';
    
    // First call - cache miss (will take 2 seconds)
    console.log('First request:');
    const start1 = Date.now();
    const data1 = await getCachedUserData(userId);
    const time1 = Date.now() - start1;
    console.log(`   Result: ${data1.name}`);
    console.log(`   Time taken: ${time1}ms\n`);
    
    // Second call - cache hit (will be instant)
    console.log('Second request (should be cached):');
    const start2 = Date.now();
    const data2 = await getCachedUserData(userId);
    const time2 = Date.now() - start2;
    console.log(`   Result: ${data2.name}`);
    console.log(`   Time taken: ${time2}ms\n`);
    
    console.log(`⚡ Performance improvement: ${((time1 - time2) / time1 * 100).toFixed(1)}% faster!`);
    
  } catch (error) {
    console.error('Error:', error.message);
    console.log('💡 Make sure Redis server is running');
  } finally {
    await client.quit();
    console.log('\n✅ Disconnected from Redis');
  }
}

main();
