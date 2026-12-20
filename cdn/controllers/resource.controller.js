import { getResource } from "../services/resource.service.js";

export const fetchFile = async (req, res) => {
    try {
        const result = await getResource(req.params.resource);

        res.setHeader("Content-Type", result.contentType);
        return res.status(result.status).send(result.data);
    } catch (error) {
        return res.status(502).send("Origin server error");
    }
};