import pool from "../config/db.js";
import { extname, join } from "path";

class CourseService {
  async getCourseService() {
    let resData = await pool.query("select * from courses");

    return { status: 200, data: resData.rows };
  }

  async createCourseService(req) {
    const { banner, intro_video } = req.files;
    const { name, description, level, price, category_id } = req.body;

    let banner_name = Date().now() + extname(banner.name);
    let intro_name = Date().now() + extname(intro_video.name);

    await pool.query(
      "insert into courses (banner, intro_video,  name, description, level, price, category_id ) values ( $1, $2, $3, $4, $5, $6, $7 )",
      [banner_name, intro_name, name, description, level, price, category_id],
    );

    banner.mv(
      join(process.cwd(), "src", "uploads", "images", banner_name),
      (err) => {
        if (err) {
          console.log(err);
        }
      },
    );

    intro_video.mv(
      join(process.cwd(), "src", "uploads", "videos", intro_name),
      (err) => {
        if (err) {
          console.log(err);
        }
      },
    );

    return { status: 201, message: "Course created successfully" };
  }

  async updateCourseService(req) {
    const { banner, intro_video } = req.files;
    const { name, description, level, price, category_id } = req.body;
  }
}

const courseService = new CourseService();
export default courseService;
