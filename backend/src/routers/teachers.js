import express from "express";
import teacherController from "../controllers/teachers.js";
import teacherMiddleware from "../middleware/teacherValidation.js";

const router = express.Router();

router
  .post(
    "/api/v1/teachers",
    teacherMiddleware.teacherAddSchema,
    teacherController.addNewTeacher,
  )
  .get("/api/v1/teachers/all", teacherController.getAllTeachers)
  .put(
    "/api/v1/teachers/:teacherId",
    teacherMiddleware.updateTeacherSchema,
    teacherController.updateTeacher,
  )
  .delete("/api/v1/teachers/:teacherId", teacherController.deleteTeacher);

export default router;
