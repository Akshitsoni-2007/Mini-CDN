import { stats } from "./stats.store.js";
import { cache } from "../cache/cache.store.js";
import { MAX_CACHE_ENTRIES } from "../config/config.js";

export const incrementStat = (metric) => {
    stats[metric]++;
};

export const getStats = () => {
    const totalRequests = stats.hits + stats.misses;

    return {
        totalRequests,
        ...stats,
        hitRatio: totalRequests === 0 ? 0 : Number((stats.hits / totalRequests * 100).toFixed(2)),
        cacheOccupancy: {
            entries: cache.size,
            capacity: MAX_CACHE_ENTRIES
        }
    };
};

export const resetStats = () => {
    for (const metric of Object.keys(stats)) {
        stats[metric] = 0;
    }
};