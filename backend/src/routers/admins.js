import express from "express";
import adminController from "../controllers/admins.js";
import adminsMiddleware from "../middleware/validation.js";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";

const router = express.Router();

router
  .post(
    "/admins",
    // authGuard,
    // roleGuard("adminstrator"),
    adminsMiddleware.addAdminMiddle,
    adminController.addNewAdmin,
  )
  .get(
    "/admins/all",
    // authGuard,
    // roleGuard("adminstrator"),
    adminController.getAllAdmins,
  )
  .put(
    "/admins/:adminId",
    // authGuard,
    // roleGuard("adminstrator"),
    adminsMiddleware.updateAdminMiddle,
    adminController.updateAdmin,
  )
  .delete(
    "/admins/:adminId",
    // authGuard,
    // roleGuard("adminstrator"),
    adminController.deleteAdmin,
  );

export default router;
