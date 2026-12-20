import { invalidateResource, clearAllCache } from "../cache/cache.service.js";

export const invalidateCache = (req, res) => {
    const resource = req.params.resource;

    if (!invalidateResource(resource)) {
        return res.status(404).json({
            message: "Resource not found in cache",
            resource
        });
    }

    console.log("Cache Invalidated:", resource);
    return res.status(200).json({
        message: "Cache invalidated successfully",
        resource
    });
};

export const clearCache = (req, res) => {
    const removed = clearAllCache();

    console.log("Cache Cleared:", removed, "entries");
    return res.status(200).json({
        message: "Cache cleared successfully",
        removed
    });
};