# Redis Project - JavaScript Implementation

A comprehensive Redis project demonstrating various Redis operations using Node.js.

## Prerequisites

- Node.js (v14 or higher)
- Redis Server running on localhost:6379

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure Redis server is running:
```bash
# On Windows (if installed via WSL or native)
redis-server

# Or using Docker
docker run -d -p 6379:6379 redis:latest
```

## Usage

Run the project:
```bash
npm start
```

## Features Demonstrated

1. **String Operations** - Basic set/get operations
2. **Hash Operations** - Working with Redis hashes (objects)
3. **List Operations** - Push, range, and length operations
4. **Set Operations** - Add members and get all members
5. **Expiration (TTL)** - Setting time-to-live for keys
6. **Increment/Decrement** - Atomic counter operations
7. **Key Existence** - Checking if keys exist
8. **Pattern Matching** - Finding keys by pattern

## Project Structure

```
Redis-Project/
├── index.js       # Main application file
├── package.json   # Dependencies and scripts
└── README.md      # This file
```

## Redis Operations Covered

- `SET` / `GET` - String operations
- `HSET` / `HGET` / `HGETALL` - Hash operations
- `LPUSH` / `LRANGE` / `LLEN` - List operations
- `SADD` / `SMEMBERS` / `SCARD` - Set operations
- `SETEX` / `TTL` - Expiration operations
- `INCR` / `INCRBY` - Counter operations
- `EXISTS` - Key existence check
- `KEYS` - Pattern matching

## Notes

- The project uses the official `redis` npm package (v4.6.0)
- All operations are asynchronous and use async/await
- Error handling is included for connection issues
- The client automatically disconnects after operations complete
