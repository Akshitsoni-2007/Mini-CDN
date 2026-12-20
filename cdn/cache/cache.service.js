import { cache } from "./cache.store.js";
import { CACHE_TTL } from "../config/config.js";

export const getCachedResource = (resource) => {
    const entry = cache.get(resource);

    if (!entry) return null;

    if (Date.now() >= entry.expiresAt) {
        console.log("Cache Expired:", resource);
        cache.delete(resource);
        return null;
    }

    return entry;
};

export const setCache = (resource, data, contentType) => {
    const cachedAt = Date.now();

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