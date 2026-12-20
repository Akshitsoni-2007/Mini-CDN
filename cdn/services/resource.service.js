import { getCachedResource, setCache } from "../cache/cache.service.js";
import { fetchFromOrigin } from "./origin.service.js";

export const getResource = async (resource) => {
    const cachedData = getCachedResource(resource);

    if (cachedData) {
        console.log("Cache HIT:", resource);
        return {
            status: 200,
            data: cachedData.data,
            contentType: cachedData.contentType
        };
    }

    console.log("Cache MISS:", resource);
    const result = await fetchFromOrigin(resource);

    if (result.status === 200) {
        setCache(resource, result.data, result.contentType);
    }

    return result;
};