import express from "express";
import resourceRoutes from "./routes/resource.routes.js";
import cacheRoutes from "./routes/cache.routes.js";
import healthRoutes from "./routes/health.routes.js";
import { CDN_PORT } from "./config/config.js";

const app = express();
app.use(express.json());

app.use("/fetch", resourceRoutes);
app.use("/cache", cacheRoutes);
app.use("/", healthRoutes);

const startServer = () => {
    try {
        app.listen(CDN_PORT, () => {
            console.log(`CDN server is running on port ${CDN_PORT}`);
        });
    } catch (err) {
        console.error("Can't start cdn server", err);
    }
};

startServer();
