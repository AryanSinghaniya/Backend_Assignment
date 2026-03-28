import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask
} from "../../controllers/taskController.js";
import { requireAuth } from "../../middlewares/auth.js";
import { validateRequest } from "../../middlewares/validateRequest.js";
import {
  createTaskSchema,
  taskIdParamSchema,
  updateTaskSchema
} from "../../validators/taskValidator.js";

const taskRouter = Router();

taskRouter.use(requireAuth);

/**
 * @openapi
 * /api/v1/tasks:
 *   get:
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     summary: List tasks (user gets own tasks, admin gets all)
 */
taskRouter.get("/", getTasks);

/**
 * @openapi
 * /api/v1/tasks:
 *   post:
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     summary: Create a task
 */
taskRouter.post("/", validateRequest(createTaskSchema), createTask);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     summary: Get one task by id
 */
taskRouter.get("/:id", validateRequest(taskIdParamSchema), getTaskById);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   patch:
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     summary: Update one task by id
 */
taskRouter.patch("/:id", validateRequest(updateTaskSchema), updateTask);

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   delete:
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     summary: Delete one task by id
 */
taskRouter.delete("/:id", validateRequest(taskIdParamSchema), deleteTask);

export default taskRouter;
