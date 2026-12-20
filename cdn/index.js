import express from "express";
import { fetchFile, status, healthCheck, invalidateCache, clearCache } from "./routeHandler.js";

const app = express()
app.use(express.json());

app.get("/", healthCheck)
app.get("/status", status)
app.get("/fetch/:resource", fetchFile)
app.delete("/cache/:resource", invalidateCache)
app.delete("/cache", clearCache)

const startServer = () => {
    try {
        app.listen(3000, () => {
            console.log("CDN server is running on port 3000")
        })
    } catch (err) {
        console.error("Can't start cdn server", err)
    }
}

startServer();