import { Router } from "express";
import { status, healthCheck } from "../controllers/health.controller.js";

const router = Router();

router.get("/", healthCheck);
router.get("/status", status);

export default router;