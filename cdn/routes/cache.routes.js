import { Router } from "express";
import { invalidateCache, clearCache, getCacheStats, resetCacheStats } from "../controllers/cache.controller.js";

const router = Router();

router.get("/stats", getCacheStats);
router.delete("/stats", resetCacheStats);
router.delete("/:resource", invalidateCache);
router.delete("/", clearCache);

export default router;