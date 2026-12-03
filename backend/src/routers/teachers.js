import express from "express";
import teacherController from "../controllers/teachers.js";
import teacherMiddleware from "../middleware/teacherValidation.js";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";

const router = express.Router();

router
  .post(
    "/teachers",
    authGuard,
    roleGuard("adminstrator"),
    teacherMiddleware.teacherAddSchema,
    teacherController.addNewTeacher,
  )
  .get(
    "/teachers/my/courses",
    authGuard,
    roleGuard("teacher"),
    teacherController.myCourses,
  )
  .get(
    "/teachers/all",
    authGuard,
    roleGuard("adminstrator"),
    teacherController.getAllTeachers,
  )
  .put(
    "/teachers/:teacherId",
    authGuard,
    roleGuard("adminstrator"),
    teacherMiddleware.updateTeacherSchema,
    teacherController.updateTeacher,
  )
  .delete(
    "/teachers/:teacherId",
    authGuard,
    roleGuard("adminstrator"),
    teacherController.deleteTeacher,
  );

export default router;
