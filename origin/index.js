import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { verifyCDN } from "./middleware/auth.middleware.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(verifyCDN);
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

app.get("/file", (req, res) => {
    try {
        res.send("this content is from origin server");
    } catch (err) {
        console.error(err);
    }
})

app.get("/info", (req, res) => {
    try {
        res.json({
            server: "origin",
            status: "running",
            message: "origin server is healthy"
        })
    } catch (err) {
        console.error(err);
    }
})

const startServer = () => {
    try {
        app.listen(4000, () => {
            console.log(`server is running on port 4000`)
        })
    } catch (err) {
        console.error("failed to start server", err);
    }
}

startServer();