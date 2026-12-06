import express from "express";
import sectionController from "../controllers/section.js";
import sectionMiddleware from "../middleware/sectionValidation.js";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";

const router = express.Router();

router
  .get(
    "/sections/all",
    authGuard,
    roleGuard("adminstrator"),
    sectionController.getAllSections,
  )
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
  )
  .put(
    "/sections/:sectionId",
    authGuard,
    roleGuard("teacher"),
    sectionMiddleware.updateSectionSchema,
    sectionController.updateSection,
  )
  .delete(
    "/sections/:sectionId",
    authGuard,
    roleGuard("teacher"),
    sectionController.deleteSection,
  );

export default router;
