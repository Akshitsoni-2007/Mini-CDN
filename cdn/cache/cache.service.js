import { cache } from "./cache.store.js";
import { CACHE_TTL, MAX_CACHE_ENTRIES } from "../config/config.js";
import { incrementStat } from "../analytics/stats.service.js";

export const getCachedResource = (resource) => {
    const entry = cache.get(resource);

    if (!entry) return null;

    if (Date.now() >= entry.expiresAt) {
        console.log("Cache Expired:", resource);
        cache.delete(resource);
        incrementStat("expirations");
        return null;
    }

    // Move the accessed resource to the most recently used position.
    cache.delete(resource);
    cache.set(resource, entry);

    return entry;
};

export const setCache = (resource, data, contentType) => {
    const cachedAt = Date.now();

    // Reclaim expired entries before evicting a valid resource.
    for (const [key, entry] of cache) {
        if (cachedAt >= entry.expiresAt) {
            cache.delete(key);
            incrementStat("expirations");
        }
    }

    if (MAX_CACHE_ENTRIES <= 0) return;

    // Updating an existing key does not require another cache slot.
    if (!cache.has(resource) && cache.size >= MAX_CACHE_ENTRIES) {
        const lruKey = cache.keys().next().value;
        cache.delete(lruKey);
        incrementStat("evictions");
        console.log("Cache Evicted (LRU):", lruKey);
    }

    // Reinserting an existing key also refreshes its usage order.
    cache.delete(resource);
    cache.set(resource, {
        data,
        contentType,
        cachedAt,
        expiresAt: cachedAt + CACHE_TTL
    });
};

export const invalidateResource = (resource) => cache.delete(resource);

export const clearAllCache = () => {
    const removed = cache.size;
    cache.clear();
    return removed;
};