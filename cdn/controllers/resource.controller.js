import { getResource } from "../services/resource.service.js";

export const fetchFile = async (req, res) => {
    try {
        const result = await getResource(req.params.resource);

        res.setHeader("Content-Type", result.contentType);
        return res.status(result.status).send(result.data);
    } catch (error) {
        console.error("Origin request failed:", error.message, error.cause?.code || "");
        return res.status(502).send("Origin server error");
    }
};