import express from "express";
import adminController from "../controllers/admins.js";
import adminsMiddleware from "../middleware/validation.js";

const router = express.Router();

router
  .post(
    "/api/v1/admins",
    adminsMiddleware.addAdminMiddle,
    adminController.addNewAdmin,
  )
  .get("/api/v1/admins/all", adminController.getAllAdmins)
  .put(
    "/api/v1/admins/:adminId",
    adminsMiddleware.updateAdminMiddle,
    adminController.updateAdmin,
  )
  .delete("/api/v1/admins/:adminId", adminController.deleteAdmin);

export default router;
