import pool from "../config/db.js";
import argon from "argon2";

class TeacherService {
  async addNewTeacher(req) {
    const { fullname, phone, password, experience, job, site } = req.body;

    let hashPass = await argon.hash(password);

    await pool.query(
      "insert into teachers(fullname, phone, password, experience, job, site) values($1, $2, $3, $4, $5, $6)",
      [fullname, phone, hashPass, experience, job, site],
    );

    return { status: 201, message: "Teacher added" };
  }

  async getAllTeachers() {
    let resData = await pool.query("select * from teachers");

    return { status: 200, data: resData.rows };
  }

  async updateTeacher(req) {
    const { teacherId } = req.params;
    const { fullname, phone } = req.body;

    let getData = await pool.query("select * from teachers where id=$1", [
      teacherId,
    ]);

    if (!getData.rowCount) {
      return { status: 404, message: "Teacher not found" };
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
  }

  async deleteTeacher(req) {
    const { teacherId } = req.params;

    let existTeacher = await pool.query("select * from teachers where id=$1", [
      teacherId,
    ]);

    if (!existTeacher.rowCount) {
      return { status: 404, message: "Teacher not found" };
    }

    await pool.query("delete from teachers where id=$1", [teacherId]);

    return { status: 200, message: "Teacher deleted" };
  }
}

const teacherService = new TeacherService();

export default teacherService;
