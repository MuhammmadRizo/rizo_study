import pool from "../config/db.js";
import {
  ConfilictError,
  InternalServerError,
  NotFoundError,
} from "../utils/errors.js";

class CategoryService {
  async getCategories() {
    let resData = await pool.query("select * from categories");

    return { status: 201, data: resData.rows };
  }

  async createCategory(req, next) {
    try {
      const { category_name } = req.body;

      const exsisCategory = await pool.query(
        "select * from categories where cat_name=$1",
        [category_name],
      );

      if (exsisCategory.rowCount) {
        return next(new ConfilictError(409, "Category already exsist"));
      }

      await pool.query("insert into categories( cat_name ) values ( $1 )", [
        category_name,
      ]);

      return { status: 201, message: "Category created!" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async updadateCategory(req, next) {
    try {
      const { categoryId } = req.params;
      const { category_name } = req.body;

      let exsisCategory = await pool.query(
        "select * from categories where id=$1",
        [categoryId],
      );
      if (!exsisCategory.rowCount) {
        return next(new NotFoundError(404, "Category Not Found"));
      }

      await pool.query(
        `update categories set cat_name='${category_name}' where id=$1`,
        [categoryId],
      );

      return { status: 200, message: "Categry Updated" };
    } catch (error) {
      next(new InternalServerError(500, "Internal Server Error"));
    }
  }

  async deleteCategory(req, next) {
    try {
      const { categoryId } = req.params;

      let exsisCategory = await pool.query(
        "select * from categories where id=$1",
        [categoryId],
      );
      if (!exsisCategory.rowCount) {
        return next(new NotFoundError(404, "Category Not Found"));
      }

      await pool.query("delete from categories where id=$1", [categoryId]);

      return { status: 200, message: "Category delete successful" };
    } catch (error) {
      next(new InternalServerError(500, "Internal Server Error"));
    }
  }
}

const categoryService = new CategoryService();
export default categoryService;
