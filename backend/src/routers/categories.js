import express from "express";
import categoryController from "../controllers/categories.js";
import categoryMiddleware from "../middleware/catoryValidation.js";

const router = express.Router();

router
  .post(
    "/categories",
    categoryMiddleware.createCategorySchema,
    categoryController.createCategory,
  )
  .get("/categories/all", categoryController.getCategories)
  .put(
    "/categories/:categoryId",
    categoryMiddleware.updateCategorySchema,
    categoryController.updateCategory,
  )
  .delete("/categories/:categoryId", categoryController.deleteCategory);

export default router;
