import { Router } from "express";
import authRouter from "./authRoutes.js";
import taskRouter from "./taskRoutes.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/tasks", taskRouter);

export default router;
