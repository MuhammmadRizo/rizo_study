import pool from "../config/db.js";
import { extname, join } from "path";
import fs from "fs";
import {
  BadRequestError,
  ConfilictError,
  ForbiddenError,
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

      let exsistCourse = await pool.query("select * from courses where name=$1", [name])

      if(exsistCourse.rowCount){
        return next(new ConfilictError(409, "Course already added"))
      }
  
      if (
        level != "beginner" &&
        level != "elementry" &&
        level != "intermediate" &&
        level != "advanced"
      ) {
        return next(
          new ForbiddenError(
            409,
            "You can't add this you can add 'beginner','elementry','intermediate', 'advanced'",
          ),
        );
      }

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

  async updateCourseService(req, next) {
    try {
      const { courseId } = req.params;
      const { id: userId, role } = req.user.id;
      const { banner, intro_video } = req.files;
      const { name, description, level, price } = req.body;

      const exsistCourse = await pool.query(
        "select * from courses where id=$1",
        [courseId],
      );

      if (!exsistCourse.rowCount) {
        return next(new NotFoundError(404, "Course Not Found With This ID"));
      }

      const oldCourse = exsistCourse.rows[0];

      const courseOwner = exsistCourse.rows[0].teacherId === userId;
      const cAdmin = role === "adminstrator";

      if (!cAdmin && !courseOwner) {
        return next(new ForbiddenError(403, "You can't do any exercises"));
      }

      let banner_name = oldCourse.banner;
      if (banner) {
        const allowedBannerType = [
          "image/jpeg",
          "image/png",
          "image/jpg",
          "image/webp",
        ];

        if (!allowedBannerType.includes(banner.mimetype)) {
          return next(
            new UnsupportedMediaTypeError(415, "UnSupportedMediaType"),
          );
        }

        banner_name = Date.now() + extname(banner.name);
      }

      let intro_name = oldCourse.intro_video;
      if (intro_video) {
        const allowedBannerType = ["video/mp4", "video/mov"];

        if (!allowedBannerType.includes(intro_video.mimetype)) {
          return next(
            new UnsupportedMediaTypeError(415, "UnSupportedMediaType"),
          );
        }

        intro_name = Date.now() + extname(intro_video.name);
      }

      const updatedCourse = await pool.query(
        "update courses set banner=$1, intro_video=$2, teacher_id=$3, name=$4, description=$5, level=$6, price=$7 where id=$8",
        [
          banner_name,
          intro_name,
          userId,
          name ?? oldCourse.name,
          description ?? oldCourse.description,
          level ?? oldCourse.level,
          price ?? oldCourse.price,
          courseId,
        ],
      );

      if (banner) {
        banner.mv(
          join(process.cwd(), "src", "uploads", "images", banner_name),
          (err) => {
            console.log(err);
          },
        );

        if (oldCourse.banner) {
          const oldCourseBannerPath = join(
            process.cwd(),
            "src",
            "uploads",
            "images",
            oldCourse.banner,
          );
          fs.unlinkSync(oldCourseBannerPath);
        }
      }

      if (intro_video) {
        banner.mv(
          join(process.cwd(), "src", "uploads", "images", intro_name),
          (err) => {
            console.log(err);
          },
        );

        if (oldCourse.intro_video) {
          const oldCourseIntroPath = join(
            process.cwd(),
            "src",
            "uploads",
            "images",
            oldCourse.intro_video,
          );
          if (fs.existsSync(oldCourseIntroPath)) {
            fs.unlinkSync(oldCourseBannerPath);
          }
        }
      }

      return { status: 200, message: "Course Updated Successfully" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async deleteCourseService(req, next) {
    try {
      const { courseId } = req.params;

      await pool.query("update courses set confirm='false' where id=$1", [
        courseId,
      ]);

      return { status: 200, message: "Course deactivated" };
    } catch (error) {
      next(new InternalServerError(500, err));
    }
  }
}

const courseService = new CourseService();
export default courseService;
