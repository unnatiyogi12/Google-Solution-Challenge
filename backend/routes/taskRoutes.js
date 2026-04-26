
import express from "express";
import { assignTask, getMyTasks, updateTask } from "../controllers/taskController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/assign", protect, assignTask);
router.get("/my", protect, getMyTasks);
router.post("/update", protect, updateTask);

export default router;