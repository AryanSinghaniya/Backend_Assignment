import { prisma } from "../config/prisma.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createTask = asyncHandler(async (req, res) => {
  const { title, description } = req.validated.body;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      ownerId: req.user.id
    }
  });

  res.status(201).json({
    success: true,
    message: "Task created",
    data: task
  });
});

export const getTasks = asyncHandler(async (req, res) => {
  const where = req.user.role === "ADMIN" ? {} : { ownerId: req.user.id };

  const tasks = await prisma.task.findMany({
    where,
    orderBy: { createdAt: "desc" }
  });

  res.status(200).json({
    success: true,
    data: tasks
  });
});

export const getTaskById = asyncHandler(async (req, res) => {
  const { id } = req.validated.params;

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  if (req.user.role !== "ADMIN" && task.ownerId !== req.user.id) {
    throw new ApiError(403, "You can access only your own tasks");
  }

  res.status(200).json({
    success: true,
    data: task
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.validated.params;
  const updates = req.validated.body;

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  if (req.user.role !== "ADMIN" && task.ownerId !== req.user.id) {
    throw new ApiError(403, "You can update only your own tasks");
  }

  const updatedTask = await prisma.task.update({
    where: { id },
    data: updates
  });

  res.status(200).json({
    success: true,
    message: "Task updated",
    data: updatedTask
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.validated.params;

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  if (req.user.role !== "ADMIN" && task.ownerId !== req.user.id) {
    throw new ApiError(403, "You can delete only your own tasks");
  }

  await prisma.task.delete({ where: { id } });

  res.status(200).json({
    success: true,
    message: "Task deleted"
  });
});
