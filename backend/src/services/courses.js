import pool from "../config/db.js";
import { extname, join } from "path";
import {
  BadRequestError,
  InternalServerError,
  NotFoundError,
  UnsupportedMediaTypeError,
} from "../utils/errors.js";

class CourseService {
  async getCourseService(next) {
    try {
      let resData = await pool.query("select * from courses");

      return { status: 200, data: resData.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async createCourseService(req, next) {
    try {
      const { banner, intro_video } = req.files || {};
      const { name, description, level, price, category_id } = req.body;
      let teacherId = req.user.id;

      if (!banner) {
        return next(new BadRequestError(400, "Banner is required"));
      }

      let allowedBannerType = [
        "image/png",
        "image/jpg",
        "image/jpeg",
        "image/webp",
      ];

      if (!allowedBannerType.includes(banner.mimetype)) {
        return next(
          new UnsupportedMediaTypeError(415, "Un Supported Media Type"),
        );
      }

      if (intro_video) {
        let allowedIntroType = ["video/mp4", "video/mov"];
        if (!allowedIntroType.includes(intro_video.mimetype)) {
          return next(
            new UnsupportedMediaTypeError(415, "Un Supported Media Type"),
          );
        }
      }

      console.log(banner);

      const exsisCategory = await pool.query(
        "select * from categories where id=$1",
        [category_id],
      );

      if (!exsisCategory.rowCount) {
        return next(new NotFoundError(404, "Category Not Found"));
      }

      let banner_name = Date.now() + extname(banner.name);
      let intro_name = intro_video
        ? Date.now() + extname(intro_video.name)
        : null;

      await pool.query(
        "insert into courses (banner, intro_video, teacher_id,  name, description, level, price, category_id ) values ( $1, $2, $3, $4, $5, $6, $7, $8 )",
        [
          banner_name,
          intro_name,
          teacherId,
          name,
          description,
          level,
          price,
          category_id,
        ],
      );

      banner.mv(
        join(process.cwd(), "src", "uploads", "images", banner_name),
        (err) => {
          if (err) {
            console.log(err);
          }
        },
      );

      if (intro_video) {
        intro_video.mv(
          join(process.cwd(), "src", "uploads", "videos", intro_name),
          (err) => {
            if (err) {
              console.log(err);
            }
          },
        );
      }

      return { status: 201, message: "Course created successfully" };
    } catch (error) {
      console.log(error);
      next(new InternalServerError(500, error));
    }
  }

  async updateCourseService(req) {
    const { banner, intro_video } = req.files;
    const { name, description, level, price, category_id } = req.body;
  }

  async deleteCourseService(req) {
    const { courseId } = req.body;

    await pool.query("update courses set confirm=false where id=$1", [
      courseId,
    ]);

    return { status: 200, message: "Course deactivated" };
  }
}

const courseService = new CourseService();
export default courseService;
