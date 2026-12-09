import pool from "../config/db.js";
import argon from "argon2";
import {
  ConfilictError,
  InternalServerError,
  NotFoundError,
} from "../utils/errors.js";

class TeacherService {
  async addNewTeacher(req, next) {
    try {
      const { fullname, phone, password, experience, job, site } = req.body;

      let hashPass = await argon.hash(password);

      let exsistTeacher = await pool.query(
        "select * from teachers where phone=$1",
        [phone],
      );

      if (exsistTeacher.rowCount) {
        return next(new ConfilictError(409, "User already exsist"));
      }

      await pool.query(
        "insert into teachers(fullname, phone, password, experience, job, site) values($1, $2, $3, $4, $5, $6)",
        [fullname, phone, hashPass, experience, job, site],
      );

      return { status: 201, message: "Teacher added" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async myCourses(req, next) {
    try {
      const teacherId = req.user.id;

      const courses = await pool.query(
        "select * from courses where teacher_id=$1",
        [teacherId],
      );

      if (!courses.rowCount) {
        return next(new NotFoundError(404, "This teacher haven't any courses"));
      }

      return {
        status: 200,
        data: courses.rows,
      };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async getAllTeachers(next) {
    try {
      let resData = await pool.query("select * from teachers");

      return { status: 200, data: resData.rows };
    } catch (error) {
      next(new InternalServerError(500, "Internal Server Error"));
    }
  }

  async updateTeacher(req) {
    try {
      const { teacherId } = req.params;
      const { fullname, phone } = req.body;

      let getData = await pool.query("select * from teachers where id=$1", [
        teacherId,
      ]);

      if (!getData.rowCount) {
        return next(new NotFoundError(404, "Teacher not found"));
      }

      let information = fullname ? `fullname='${fullname}'` : "";
      information += phone
        ? fullname
          ? ", " + `phone='${phone}'`
          : `phone='${phone}'`
        : "";

      await pool.query(`update teachers set ${information} where id=$1`, [
        teacherId,
      ]);

      return { status: 200, message: "teacher updated" };
    } catch (error) {
      next(new InternalServerError(500, "Internal Server Error"));
    }
  }

  async deleteTeacher(req, next) {
    try {
      const { teacherId } = req.params;

      let existTeacher = await pool.query(
        "select * from teachers where id=$1",
        [teacherId],
      );

      if (!existTeacher.rowCount) {
        return next(new NotFoundError(404, "Teacher not found"));
      }

      await pool.query("delete from teachers where id=$1", [teacherId]);

      return { status: 200, message: "Teacher deleted" };
    } catch (error) {
      next(new InternalServerError(500, "Internal Server Error"));
    }
  }
}

const teacherService = new TeacherService();

export default teacherService;
