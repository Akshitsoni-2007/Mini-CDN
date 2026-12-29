# Mini CDN

A mini CDN built using **Node.js and Express** to explore how content delivery networks work behind the scenes. This project simulates the interaction between an origin server and a CDN, with caching to reduce repeated resource fetching.

## About the Project

A Content Delivery Network (CDN) helps deliver content efficiently by caching resources and serving repeated requests faster.

This project implements a simplified CDN architecture using Node.js and Express. It consists of an **origin server** that provides the original resources and a **CDN layer** that caches resources and serves subsequent requests.

The goal is to understand caching, resource delivery, cache expiration, and backend architecture by building things from scratch.

## Features

- **In-memory caching** — Stores resources in memory for subsequent requests.
- **Cache hit & miss handling** — Serves cached resources when available and fetches them from the origin server on a cache miss.
- **Cache expiration (TTL)** — Cached entries expire after a configured time period.
- **Origin server simulation** — Separate origin server for serving original resources.
- **Binary resource delivery** — Preserves raw resource bytes and Content-Type headers.
- **Cache invalidation** — Clear individual resources or the entire cache.
- **Bounded cache and LRU eviction** — Limits the cache to 3 entries by default, removes expired entries before insertion, and evicts the least recently used resource when full. Cache hits refresh usage order without extending TTL.
- **Origin access protection** — Requires a shared secret header for origin requests, including static resources.
- **Modular architecture** — Separates routing, HTTP controllers, services, cache operations, and configuration.

## Tech Stack

- Node.js
- Express.js
- JavaScript

## Project Structure

```text
Mini-cdn/
├── cdn/
│   ├── cache/
│   │   ├── cache.store.js
│   │   └── cache.service.js
│   ├── config/
│   │   └── config.js
│   ├── controllers/
│   │   ├── resource.controller.js
│   │   ├── cache.controller.js
│   │   └── health.controller.js
│   ├── routes/
│   │   ├── resource.routes.js
│   │   ├── cache.routes.js
│   │   └── health.routes.js
│   ├── services/
│   │   ├── origin.service.js
│   │   └── resource.service.js
│   └── index.js
├── origin/
│   ├── public/
│   └── index.js
├── package.json
└── README.md
```

- **Routes:** Map endpoints to controllers.
- **Controllers:** Handle HTTP requests and responses.
- **Services:** Coordinate resource delivery and origin fetching.
- **Cache:** Own in-memory storage, TTL, and invalidation.
- **Config:** Centralizes CDN port, origin URL, and cache TTL.

## Architecture

The project consists of two main components:

- **Origin Server:** Serves the original resources.
- **CDN Server:** Receives client requests, checks its cache, and retrieves resources from the origin server when necessary.

### Request Flow

1. A client sends a request to the CDN server.
2. The CDN checks whether the requested resource exists in its cache.
3. **Cache Hit:** If the resource is cached and hasn't expired, the CDN serves it directly.
4. **Cache Miss:** The CDN requests the resource from the origin server.
5. The CDN stores the retrieved resource in its cache only if the origin returns HTTP 200.
6. The resource is served to the client.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/mini-cdn.git
cd mini-cdn
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the Origin Server

Requires Node.js 20.6 or newer. Create a local `.env` from `.env.example` and set `ORIGIN_SECRET` to a strong random secret before starting either server. Both servers use the same local environment file. Never commit `.env`. Direct origin requests without the correct `X-CDN-Secret` header return 403. This is a local learning setup; production requires HTTPS and network-level restrictions.

```bash
npm run origin
```

### 4. Start the CDN Server

Open another terminal in the project directory:

```bash
npm run cdn
```

### 5. Send a Request

Send a request to the CDN endpoint using your browser, Postman, or curl to test resource delivery and caching.

| Method | CDN endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | Health check |
| GET | `/status` | Server status |
| GET | `/fetch/:resource` | Retrieve a resource through the CDN |
| DELETE | `/cache/:resource` | Invalidate a cached resource |
| DELETE | `/cache` | Clear all cache entries |
| GET | `/cache/stats` | Retrieve in-memory cache statistics |
| DELETE | `/cache/stats` | Reset statistics without clearing cached resources |

The DELETE endpoints are intended for local development only; protect them before exposing the server publicly.

## Learning Goals

- Understand the fundamentals of CDN architecture.
- Learn how origin servers and CDN servers interact.
- Implement caching from scratch.
- Understand cache hits, cache misses, and TTL-based expiration.
- Explore backend architecture and modular code organization.
- Develop practical backend development and system design skills.

## Roadmap

- [x] Set up the origin server
- [x] Set up the CDN server
- [x] Separate cache, route handling, and server logic
- [x] Implement in-memory caching
- [x] Implement cache hit and miss handling
- [x] Implement cache expiration (TTL)
- [x] Implement cache invalidation
- [x] Implement cache size limits and FIFO eviction
- [x] Implement LRU eviction
- [x] Implement origin access protection
- [x] Add cache statistics and analytics
- [ ] Implement request coalescing
- [ ] Implement rate limiting
- [ ] Add performance benchmarking
- [ ] Implement multiple edge servers
- [ ] Implement load balancing
- [ ] Implement advanced origin authentication: HMAC-SHA256 request signing, timestamp and nonce replay protection, and key IDs with secret rotation

## Note

This is a learning project and a simplified CDN implementation. It is not intended for production use.

---

Built as a hands-on backend and system design learning project.