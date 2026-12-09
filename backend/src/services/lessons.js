import pool from "../config/db.js";
import {
  ConfilictError,
  ForbiddenError,
  InternalServerError,
  NotFoundError,
  UnsupportedMediaTypeError,
} from "../utils/errors.js";
import { extname, join } from "path";
import fs from "fs";

class LessonService {
  async getLessons(req, next) {
    try {
      const { sectionId } = req.params;
      const teacherId = req.user.id;

      let exsistLesson = await pool.query(
        "select * from lessons l inner join sections s on l.section_id = s.id inner join courses c on s.course_id = c.id where l.section_id=$1",
        [sectionId],
      );

      if (!exsistLesson.rowCount) {
        return next(new NotFoundError(404, "Lessons Not Found"));
      }

      return { status: 200, data: exsistLesson.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
      console.log(error);
    }
  }

  async addNewLesson(req, next) {
    try {
      const { video_file } = req.files;
      const { section_id, name, description } = req.body;
      const teacherId = req.user.id;

      let exsistSection = await pool.query(
        "select * from sections where id=$1",
        [section_id],
      );

      if (!exsistSection.rowCount) {
        return next(new NotFoundError(404, "Section not found with this ID"));
      }

      let permission = await pool.query(
        "select c.teacher_id from sections s inner join courses c on s.course_id = c.id where s.id=$1",
        [section_id],
      );

      if (permission.rows[0].teacher_id != teacherId) {
        return next(
          new ForbiddenError(403, "You can't add lesson for this section"),
        );
      }

      let exsistLesson = await pool.query(
        "select * from lessons where section_id=$1 and name=$2",
        [section_id, name],
      );

      if (exsistLesson.rowCount) {
        return next(
          new ConfilictError(409, "Lesson already have with this name"),
        );
      }

      const fileName = Date.now() + extname(video_file.name);

      const allowetFileTypes = ["video/mp4", "video/mov"];

      if (!allowetFileTypes.includes(video_file.mimetype)) {
        return next(new UnsupportedMediaTypeError(415, "UnSupportedMediaType"));
      }

      await pool.query(
        "insert into lessons( section_id, name, description, video_file ) values ( $1, $2, $3, $4 )",
        [section_id, name, description, fileName],
      );

      video_file.mv(
        join(process.cwd(), "src", "uploads", "videos", fileName),
        (err) => {
          return next(new InternalServerError(500, err));
        },
      );

      return { status: 201, message: "Lesson Created" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async updateLesson(req, next) {
    try {
      const { lessonId } = req.params;
      const { name, description } = req.body;
      const { video_file } = req.files;

      let exsistLesson = await pool.query("select * from lessons where id=$1", [
        lessonId,
      ]);

      if (!exsistLesson.rowCount) {
        return next(new NotFoundError(404, "Lesson is not found"));
      }

      const oldLesson = exsistLesson.rows[0];

      let video_name = oldLesson.video_file;
      if (video_file) {
        const allowedVideoType = ["video/mp4", "video/mov"];

        if (!allowedVideoType.includes(video_file.mimetype)) {
          return next(
            new UnsupportedMediaTypeError(415, "UnSupportedMediaType"),
          );
        }

        video_name = Date.now() + extname(video_file.name);
      }

      await pool.query(
        "update lessons set name=$1, description=$2, video_file=$3 where id=$4",
        [name ?? name, description ?? description, video_name, lessonId],
      );

      if (video_file) {
        video_file.mv(
          join(process.cwd(), "src", "uploads", "videos", video_name),
          (err) => {
            console.log(err);
          },
        );

        if (video_name) {
          const oldVideoPath = join(
            process.cwd(),
            "src",
            "uploads",
            "videos",
            oldLesson.video_file,
          );
          fs.unlinkSync(oldVideoPath);
        }
      }

      return { status: 200, message: "Updated successfully" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async deleteLesson(req, next) {
    try {
      const { lessonId } = req.params;

      await pool.query("delete from lessons where id=$1", [lessonId]);

      return { status: 200, message: "Lesson deleted" };
    } catch (error) {
      next(new InternalServerError(500, err));
    }
  }
}

const lessonsService = new LessonService();
export default lessonsService;
