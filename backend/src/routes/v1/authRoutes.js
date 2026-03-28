import { Router } from "express";
import { getMe, listUsers, login, register } from "../../controllers/authController.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validateRequest } from "../../middlewares/validateRequest.js";
import { loginSchema, registerSchema } from "../../validators/authValidator.js";

const authRouter = Router();

/**
 * @openapi
 * /api/v1/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 */
authRouter.post("/register", validateRequest(registerSchema), register);

/**
 * @openapi
 * /api/v1/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login and receive JWT token
 */
authRouter.post("/login", validateRequest(loginSchema), login);

/**
 * @openapi
 * /api/v1/auth/me:
 *   get:
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     summary: Get current user profile
 */
authRouter.get("/me", requireAuth, getMe);

/**
 * @openapi
 * /api/v1/auth/users:
 *   get:
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     summary: Admin only - list all users
 */
authRouter.get("/users", requireAuth, requireRole("ADMIN"), listUsers);

export default authRouter;
