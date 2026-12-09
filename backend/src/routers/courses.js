import express from "express";
import courseController from "../controllers/courses.js";
import courseMiddleware from "../middleware/courseValidation.js";
import roleGuard from "../middleware/role.guard.js";
import authGuard from "../middleware/auth.guard.js";

const router = express.Router();

router
  .post(
    "/courses",
    authGuard,
    roleGuard("teacher"),
    courseMiddleware.createCourseSchema,
    courseController.createCourse,
  )
  .get(
    "/courses/all",
    authGuard,
    roleGuard("adminstrator", "student"),
    courseController.getCourses,
  )
  .patch(
    "/courses/:courseId",
    authGuard,
    roleGuard("adminstrator", "teacher"),
    courseMiddleware.updateCourseSchema,
    courseController.updateCourse,
  )
  .delete(
    "/courses/:courseId",
    authGuard,
    roleGuard("adminstrator", "teacher"),
    courseController.deleteCourse,
  );

export default router;
