import express from "express";
import courseController from "../controllers/courses.js";
// import courseMiddleware from "../middleware/courseValidation.js";

const router = express.Router();

router
  .post(
    "/courses",
    // courseMiddleware.createCourseSchema,
    courseController.createCourse,
  )
  .get("/courses/all", courseController.getCourses)
  .patch(
    "/courses/:categoryId",
    // courseMiddleware.updateCourseSchema,
    courseController.updateCourse,
  )
  .delete("/courses/:categoryId", courseController.deleteCourse);

export default router;
