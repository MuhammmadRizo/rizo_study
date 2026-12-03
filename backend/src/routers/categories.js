import express from "express";
import categoryController from "../controllers/categories.js";
import categoryMiddleware from "../middleware/catoryValidation.js";
import authGuard from "../middleware/auth.guard.js";
import roleGuard from "../middleware/role.guard.js";

const router = express.Router();

router
  .post(
    "/categories",
    authGuard,
    roleGuard("teacher"),
    categoryMiddleware.createCategorySchema,
    categoryController.createCategory,
  )
  .get(
    "/categories/all",
    authGuard,
    roleGuard("adminstrator", "teacher"),
    categoryController.getCategories,
  )
  .put(
    "/categories/:categoryId",
    authGuard,
    roleGuard("teacher"),
    categoryMiddleware.updateCategorySchema,
    categoryController.updateCategory,
  )
  .delete(
    "/categories/:categoryId",
    authGuard,
    roleGuard("adminstrator", "teacher"),
    categoryController.deleteCategory,
  );

export default router;
