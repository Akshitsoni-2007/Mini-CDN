import { ORIGIN_URL } from "../config/config.js";

export const fetchFromOrigin = async (resource) => {
    const response = await fetch(`${ORIGIN_URL}/${resource}`);
    const arrayBuffer = await response.arrayBuffer();

    return {
        status: response.status,
        data: Buffer.from(arrayBuffer),
        contentType: response.headers.get("content-type") || "application/octet-stream"
    };
};