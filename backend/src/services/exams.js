import pool from "../config/db.js";
import {
  BadRequestError,
  InternalServerError,
  NotFoundError,
} from "../utils/errors.js";
import { extname, join } from "path";

class ExamService {
  async getExam(req, next) {
    try {
      const { lessonId } = req.params;

      let exsistExams = await pool.query(
        "select * from exams where lesson_id=$1",
        [lessonId],
      );

      return { status: 200, data: exsistExams.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async addExam(req, next) {
    try {
      const {
        lesson_id,
        question,
        option_a,
        option_b,
        option_c,
        option_d,
        answer,
      } = req.body;

      let exsistLesson = await pool.query("select * from lessons where id=$1", [
        lesson_id,
      ]);

      if (!exsistLesson.rowCount) {
        return next(new NotFoundError(404, "Lesson Not Found"));
      }

      await pool.query(
        "insert into exams(lesson_id, question, option_a, option_b, option_c, option_d, answer) values($1, $2, $3, $4, $5, $6, $7)",
        [lesson_id, question, option_a, option_b, option_c, option_d, answer],
      );

      return { status: 201, message: "Exam created" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async updateExam(req, next) {
    try {
      const { examId } = req.params;
      const { question, option_a, option_b, option_c, option_d, answer } =
        req.body;

      const exsistExam = await pool.query("select * from exams where id=$1", [
        examId,
      ]);

      if (!exsistExam.rowCount) {
        return next(new NotFoundError(404, "Exam Not Found With This ID"));
      }

      const oldExam = exsistExam.rows[0];

      const updatedExam = await pool.query(
        "update exams set question=$1, option_a=$2, option_b=$3, option_c=$4, option_d=$5, answer=$6 where id=$7",
        [
          question ?? oldExam.question,
          option_a ?? oldExam.option_a,
          option_b ?? oldExam.option_b,
          option_c ?? oldExam.option_c,
          option_d ?? oldExam.option_d,
          answer ?? oldExam.answer,
          examId,
        ],
      );

      return { status: 200, message: "Course Updated Successfully" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async deleteExam(req, next) {
    try {
      const { examId } = req.params;

      let exsistExam = await pool.query("select * from exams where id=$1", [
        examId,
      ]);

      if (!exsistExam.rowCount) {
        return next(new NotFoundError(404, "Exam not found"));
      }

      await pool.query("delete from exams where id=$1", [examId]);

      return { status: 200, message: "Exam deleted" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }
}

const examService = new ExamService();
export default examService;
