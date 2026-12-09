import express from "express";
import studentController from "../controllers/students.js";
import roleGuard from "../middleware/role.guard.js";
import authGuard from "../middleware/auth.guard.js";

const router = express.Router();

router
  .get(
    "/courses/my",
    // authGuard,
    // roleGuard("student"),
    studentController.getMyCourses,
  )
  .get("/students", authGuard, roleGuard("adminstrator"), studentController.getStudents)
  .delete(
    "/students/:studentId",
    authGuard,
    roleGuard("adminstrator"),
    studentController.deletStudent,
  );

export default router;
