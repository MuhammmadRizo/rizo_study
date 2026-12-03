import express from "express";
import sectionController from "../controllers/section.js";
import sectionMiddleware from "../middleware/sectionValidation.js";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";

const router = express.Router();

router
  .get(
    "/sections/:courseId",
    authGuard,
    roleGuard("adminstrator", "teacher"),
    sectionController.getSectionsById,
  )
  .post(
    "/sections",
    authGuard,
    roleGuard("teacher"),
    sectionMiddleware.sectionAddSchema,
    sectionController.addSection,
  );

export default router;
