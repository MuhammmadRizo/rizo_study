import express from "express";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";
import tasksController from "../controllers/tasks.js";
import tasksMiddleware from "../middleware/taskValidation.js";

const router = express.Router();

router
  .get(
    "/tasks/:lessonId",
    authGuard,
    roleGuard("teacher", "adminstrator"),
    tasksController.getTask,
  )
  .post(
    "/tasks",
    authGuard,
    roleGuard("teacher"),
    tasksController.addTask,
    tasksMiddleware.taskAddSchema,
  )
  .put(
    "/tasks/:taskId",
    authGuard,
    roleGuard("teacher"),
    tasksController.updateTask,
    tasksMiddleware.updateTaskSchema,
  )
  .delete(
    "/tasks/:taskId",
    authGuard,
    roleGuard("teacher"),
    tasksController.deleteTask,
  );
export default router;
