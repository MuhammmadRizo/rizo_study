import express from "express";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";
import materialController from "../controllers/materials.js";
import materialsMiddleware from "../middleware/materialValidation.js";

const router = express.Router();

router
  .get(
    "/materials/:lessonId",
    authGuard,
    roleGuard("teacher", "adminstrator"),
    materialController.getMaterials,
  )
  .post(
    "/materials",
    authGuard,
    roleGuard("teacher"),
    materialController.addMaterial,
    materialsMiddleware.materialAddSchema,
  )
  .put(
    "/materials/:materialId",
    authGuard,
    roleGuard("teacher"),
    materialController.updateMaterial,
    materialsMiddleware.updateMaterialSchema,
  )
  .delete(
    "/materials/:materialId",
    authGuard,
    roleGuard("teacher"),
    materialController.deleteMaterial,
  );
export default router;
