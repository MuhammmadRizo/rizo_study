import pool from "../config/db.js";
import {
  ConfilictError,
  ForbiddenError,
  InternalServerError,
  NotFoundError,
  UnsupportedMediaTypeError,
} from "../utils/errors.js";
import { extname, join } from "path";

class LessonService {
  async getLessons(req, next) {
    try {
      const { sectionId } = req.params;
      const teacherId = req.user.id;

      let exsistLesson = await pool.query(
        "select * from lessons l innner join sections s on l.section_id = s.id inner join courses c on s.course_id = c.id where l.section_id=$1",
        [sectionId],
      );

      if (!exsistLesson.rowCount) {
        return next(new NotFoundError(404, "Lessons Not Found"));
      }

      return { status: 200, data: exsistLesson.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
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
    const { lessonId } = req.params;
    const { name, description } = req.body;
    const { video_file } = req.files;

    let exsistLesson = await pool.query("select * from lessons where id=$1", [
      lessonId,
    ]);

    if (!exsistLesson.rowCount) {
      return next(new NotFoundError(404, "Lesson is not found"));
    }

    // let exsistLesson;
  }
}

const lessonsService = new LessonService();
export default lessonsService;
