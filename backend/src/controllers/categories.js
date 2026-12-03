import categoryService from "../services/categories.js";

class CategoryController {
  async getCategories(req, res, next) {
    let resData = await categoryService.getCategories();

    return res.status(resData.status).json(resData);
  }

  async createCategory(req, res, next) {
    let resData = await categoryService.createCategory(req, next);

    return res.status(resData.status).json(resData);
  }

  async updateCategory(req, res, next) {
    let resData = await categoryService.updadateCategory(req, next);

    return res.status(resData.status).json(resData);
  }

  async deleteCategory(req, res, next) {
    let resData = await categoryService.deleteCategory(req, next);

    return res.status(resData.status).json(resData);
  }
}

const categoryController = new CategoryController();
export default categoryController;
