import categoryService from "../services/categories.js";

class CategoryController {
  async getCategories(req, res) {
    let resData = await categoryService.getCategories();

    return res.status(resData.status).json(resData);
  }

  async createCategory(req, res) {
    let resData = await categoryService.createCategory(req);

    return res.status(resData.status).json(resData);
  }

  async updateCategory(req, res) {
    let resData = await categoryService.updadateCategory(req);

    return res.status(resData.status).json(resData);
  }

  async deleteCategory(req, res) {
    let resData = await categoryService.deleteCategory(req);

    return res.status(resData.status).json(resData);
  }
}

const categoryController = new CategoryController();
export default categoryController;
