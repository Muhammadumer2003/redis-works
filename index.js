const redis = require('redis');

// Create Redis client
const client = redis.createClient({
  socket: {
    host: 'localhost',
    port: 6379
  }
});

// Handle connection errors
client.on('error', (err) => console.log('Redis Client Error', err));

// Connect to Redis
async function connectRedis() {
  try {
    await client.connect();
    console.log('✅ Connected to Redis successfully!\n');
  } catch (error) {
    console.error('❌ Failed to connect to Redis:', error.message);
    console.log('💡 Make sure Redis server is running on localhost:6379');
    process.exit(1);
  }
}

// Main function demonstrating Redis operations
async function main() {
  await connectRedis();

  try {
    console.log('=== Redis Operations Demo ===\n');

    // 1. String Operations
    console.log('1. String Operations:');
    await client.set('user:name', 'John Doe');
    await client.set('user:email', 'john@example.com');
    const userName = await client.get('user:name');
    const userEmail = await client.get('user:email');
    console.log(`   Set user:name = ${userName}`);
    console.log(`   Set user:email = ${userEmail}\n`);

    // 2. Hash Operations
    console.log('2. Hash Operations:');
    await client.hSet('user:1001', {
      id: '1001',
      name: 'Alice Smith',
      email: 'alice@example.com',
      age: '28'
    });
    const userHash = await client.hGetAll('user:1001');
    console.log('   User Hash:', userHash);
    const userNameHash = await client.hGet('user:1001', 'name');
    console.log(`   User Name from Hash: ${userNameHash}\n`);

    // 3. List Operations
    console.log('3. List Operations:');
    await client.lPush('tasks', 'Task 1', 'Task 2', 'Task 3');
    const tasks = await client.lRange('tasks', 0, -1);
    console.log('   Tasks List:', tasks);
    const taskCount = await client.lLen('tasks');
    console.log(`   Total Tasks: ${taskCount}\n`);

    // 4. Set Operations
    console.log('4. Set Operations:');
    await client.sAdd('tags', 'javascript', 'redis', 'nodejs', 'database');
    const tags = await client.sMembers('tags');
    console.log('   Tags Set:', tags);
    const tagCount = await client.sCard('tags');
    console.log(`   Total Tags: ${tagCount}\n`);

    // 5. Expiration (TTL)
    console.log('5. Expiration (TTL):');
    await client.setEx('session:abc123', 10, 'active');
    const ttl = await client.ttl('session:abc123');
    console.log(`   Session TTL: ${ttl} seconds`);
    const session = await client.get('session:abc123');
    console.log(`   Session Status: ${session}\n`);

    // 6. Increment/Decrement
    console.log('6. Increment/Decrement:');
    await client.set('counter', 0);
    await client.incr('counter');
    await client.incrBy('counter', 5);
    const counter = await client.get('counter');
    console.log(`   Counter Value: ${counter}\n`);

    // 7. Check if key exists
    console.log('7. Key Existence:');
    const exists = await client.exists('user:name');
    console.log(`   Key 'user:name' exists: ${exists === 1}\n`);

    // 8. Get all keys matching pattern
    console.log('8. Pattern Matching:');
    const userKeys = await client.keys('user:*');
    console.log(`   Keys matching 'user:*': ${userKeys.join(', ')}\n`);

    console.log('=== All Operations Completed Successfully! ===');

  } catch (error) {
    console.error('Error performing operations:', error);
  } finally {
    await client.quit();
    console.log('\n✅ Disconnected from Redis');
  }
}

// Run the main function
main();
