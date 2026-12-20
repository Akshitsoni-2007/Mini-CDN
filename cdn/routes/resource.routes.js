import { Router } from "express";
import { fetchFile } from "../controllers/resource.controller.js";

const router = Router();

router.get("/:resource", fetchFile);

export default router;