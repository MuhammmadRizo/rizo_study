import express from "express";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";
import lessonsController from "../controllers/lessons.js";
import lessonsMiddleware from "../middleware/lessonValidation.js";

const router = express.Router();

router
  .post(
    "/lessons",
    authGuard,
    roleGuard("teacher"),
    lessonsMiddleware.lessonAddSchema,
    lessonsController.addNewLesson,
  )
  .get(
    "/lessons/:sectionId",
    authGuard,
    roleGuard("adminstrator", "teacher"),
    lessonsController.getLessons,
  )
  .put(
    "/lessons/:lessonId",
    authGuard,
    roleGuard("teacher", "adminstrator"),
    lessonsMiddleware.updateLessonSchema,
    lessonsController.updateLesson,
  )
  .delete(
    "/lessons/:lessonId",
    authGuard,
    roleGuard("teacher", "adminstrator"),
    lessonsController.deleteLesson,
  );

export default router;
