import express from "express";
import teacherController from "../controllers/teachers.js";
import teacherMiddleware from "../middleware/teacherValidation.js";

const router = express.Router();

router
  .post(
    "/teachers",
    teacherMiddleware.teacherAddSchema,
    teacherController.addNewTeacher,
  )
  .get("/teachers/all", teacherController.getAllTeachers)
  .put(
    "/teachers/:teacherId",
    teacherMiddleware.updateTeacherSchema,
    teacherController.updateTeacher,
  )
  .delete("/teachers/:teacherId", teacherController.deleteTeacher);

export default router;
