import express from "express";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";
import examsController from "../controllers/exams.js";
import examsMiddleware from "../middleware/examValidation.js";

const router = express.Router();

router
  .get(
    "/exams/:lessonId",
    authGuard,
    roleGuard("teacher", "adminstrator"),
    examsController.getExam,
  )
  .post(
    "/exams",
    authGuard,
    roleGuard("teacher"),
    examsController.addExam,
    examsMiddleware.examAddSchema,
  )
  .put(
    "/exams/:examId",
    authGuard,
    roleGuard("teacher"),
    examsController.updateExam,
    examsMiddleware.updateExamSchema,
  )
  .delete(
    "/exams/:examId",
    authGuard,
    roleGuard("teacher"),
    examsController.deleteExam,
  );
export default router;
