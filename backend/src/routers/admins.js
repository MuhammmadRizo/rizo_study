import express from "express";
import adminController from "../controllers/admins.js";
import adminsMiddleware from "../middleware/validation.js";

const router = express.Router();

router
  .post(
    "/admins",
    adminsMiddleware.addAdminMiddle,
    adminController.addNewAdmin,
  )
  .get("/admins/all", adminController.getAllAdmins)
  .put(
    "/admins/:adminId",
    adminsMiddleware.updateAdminMiddle,
    adminController.updateAdmin,
  )
  .delete("/admins/:adminId", adminController.deleteAdmin);

export default router;
