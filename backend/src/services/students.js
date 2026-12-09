import pool from "../config/db.js";
import { InternalServerError, NotFoundError } from "../utils/errors.js";

class StudentService {
  async getMyCourses(next) {
    try {
      let exsistCourse = await pool.query(
        "select * from students s inner join courses c on s.course_id=c.id",
      );

      return { status: 200, data: exsistCourse.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
      console.log(error);
    }
  }

  async getStudents(next) {
    try {
      let studetns = await pool.query("select * from students");

      return { status: 200, data: studetns.rows };
    } catch (error) {
      console.log(error);
      next(new InternalServerError(500, error));
    }
  }

  async deletStudent(req, next) {
    try {
      const { studentId } = req.params;

      let exsistStudent = await pool.query(
        "select * from students where id=$1",
        [studentId],
      );

      if (!exsistStudent.rowCount) {
        return next(new NotFoundError(404, "Student not found"));
      }

      await pool.query("update students set status='false' where id=$1", [
        studentId,
      ]);

      return { status: 200, message: "Student updated" };
    } catch (error) {
      console.log(error);
      next(new InternalServerError(500, error));
    }
  }
}

const studentService = new StudentService();
export default studentService;
