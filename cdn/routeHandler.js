import { cache } from "./cache.js"

const TTL = 60 * 1000;

export const fetchFile = async (req, res) => {

    const resource = req.params.resource;

    // cache lookup
    if (cache.has(resource)) {
        const cachedData = cache.get(resource);

        if (Date.now() < cachedData.expiresAt) {
            console.log("Cache HIT:", resource)
            res.setHeader("Content-Type", cachedData.contentType);
            return res.send(cachedData.data);
        }

        console.log("Cache Expired:", resource)
        cache.delete(resource);
    }

    console.log("Cache MISS:", resource);

    try {
        const response = await fetch(`http://localhost:4000/${resource}`);
        const arrayBuffer = await response.arrayBuffer();
        const data = Buffer.from(arrayBuffer);
        const contentType = response.headers.get("content-type") || "application/octet-stream";

        if (response.status !== 200) {
            res.setHeader("Content-Type", contentType);
            return res.status(response.status).send(data);
        }

        const cachedAt = Date.now();

        cache.set(resource, {
            data: data,
            contentType: contentType,
            cachedAt: cachedAt,
            expiresAt: cachedAt + TTL
        })

        res.setHeader("Content-Type", contentType);
        res.status(response.status).send(data)

    } catch (error) {
        res.status(502).send("Origin server error")
    }
}




export const status = async (req, res) => {
    res.json({
        server: "cdn",
        status: "running"
    })
}

export const healthCheck = (req, res) => {
    try {
        res.send("mini cdn server is running");
    } catch (err) {
        console.error(err)
    }
}

export const invalidateCache = (req, res) => {
    const resource = req.params.resource;

    if (!cache.delete(resource)) {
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
    const removed = cache.size;
    cache.clear();

    console.log("Cache Cleared:", removed, "entries");
    return res.status(200).json({
        message: "Cache cleared successfully",
        removed
    });
};
