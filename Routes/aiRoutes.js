import express from "express";
import { analyzeSymptoms } from "../controller/aiController.js";
import { protect, authorize } from "../Middleware/authMiddleware.js";

const router = express.Router();

router.post("/analyze", protect, authorize("doctor"), analyzeSymptoms);

export default router;