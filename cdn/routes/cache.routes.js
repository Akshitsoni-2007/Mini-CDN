import { Router } from "express";
import { invalidateCache, clearCache } from "../controllers/cache.controller.js";

const router = Router();

router.delete("/:resource", invalidateCache);
router.delete("/", clearCache);

export default router;