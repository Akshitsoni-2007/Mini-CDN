import { cache } from "./cache.js"

const TTL = 60 * 1000;

export const fetchFile = async (req, res) => {

    const resource = req.params.resource;

    // cache lookup
    if (cache.has(resource)) {
        const cachedData = cache.get(resource);

        if (Date.now() < cachedData.expiresAt) {
            console.log("Cache HIT:", resource)
            return res.send(cachedData.data);
        }

        console.log("Cache Expired:", resource)
        cache.delete(resource);
    }

    console.log("Cache MISS:", resource);

    try {
        const response = await fetch(`http://localhost:4000/${resource}`);
        const data = await response.text();

        const cachedAt = Date.now();

        cache.set(resource, {
            data: data,
            cachedAt: cachedAt,
            expiresAt: cachedAt + TTL
        })

        res.status(200).send(data)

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