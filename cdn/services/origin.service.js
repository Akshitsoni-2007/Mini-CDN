import { ORIGIN_URL } from "../config/config.js";
import { incrementStat } from "../analytics/stats.service.js";

export const fetchFromOrigin = async (resource) => {
    const secret = process.env.ORIGIN_SECRET;
    if (!secret) throw new Error("ORIGIN_SECRET is not configured");

    incrementStat("originRequests");
    const response = await fetch(`${ORIGIN_URL}/${resource}`, {
        headers: {
            "X-CDN-Secret": secret
        },
        redirect: "error"
    });
    const arrayBuffer = await response.arrayBuffer();

    return {
        status: response.status,
        data: Buffer.from(arrayBuffer),
        contentType: response.headers.get("content-type") || "application/octet-stream"
    };
};