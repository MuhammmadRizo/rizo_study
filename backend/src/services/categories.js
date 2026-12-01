import pool from "../config/db.js";

class CategoryService {
  async getCategories() {
    let resData = await pool.query("select * from categories");

    return { status: 201, data: resData.rows };
  }

  async createCategory(req) {
    const { category_name } = req.body;

    await pool.query("insert into categories( cat_name ) values ( $1 )", [
      category_name,
    ]);

    return { status: 201, message: "Category created!" };
  }

  async updadateCategory(req) {
    const { categoryId } = req.params;
    const { category_name } = req.body;

    await pool.query(
      `update categories set cat_name='${category_name}' where id=$1`,
      [categoryId],
    );

    return { status: 200, message: "Categry Updated" };
  }

  async deleteCategory(req) {
    const { categoryId } = req.params;

    await pool.query("delete from categories where id=$1", [categoryId]);

    return { status: 200, message: "Category delete successful" };
  }
}

const categoryService = new CategoryService();
export default categoryService;
