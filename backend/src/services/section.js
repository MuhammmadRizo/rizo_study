import {
  ConfilictError,
  ForbiddenError,
  InternalServerError,
  NotFoundError,
} from "../utils/errors.js";
import pool from "../config/db.js";

class SectionService {
  async getSectionsById(req, next) {
    try {
      const { courseId } = req.params;
      const { id: userId, role } = req.user.id;

      const exsistCourse = await pool.query(
        "select * from courses where id=$1",
        [courseId],
      );

      if (!exsistCourse.rowCount) {
        return next(new NotFoundError(404, "Course Not Found with this ID"));
      }

      const courseOwner = exsistCourse.rows[0].teacherId === userId;
      const cAdmin = role === "adminstrator";

      if (!cAdmin && !courseOwner) {
        return next(new ForbiddenError(403, "You can't do any exercises"));
      }

      const sections = await pool.query(
        "select * from sections where course_id=$1",
        [courseId],
      );

      if (!sections.rowCount) {
        return next(new NotFoundError(404, "Course Not Found With This ID"));
      }

      return { status: 200, data: sections.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async getAllSections(next) {
    try {
      let resData = await pool.query("select * from sections");

      return { status: 200, data: resData.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async addSection(req, next) {
    try {
      const { course_id, name } = req.body;
      let teacherId = req.user.id;

      let exsistCourse = await pool.query("select * from courses where id=$1", [
        course_id,
      ]);

      if (!exsistCourse.rowCount) {
        return next(new NotFoundError(404, "Course Not Found"));
      }

      if (exsistCourse.rows[0].teacher_id != teacherId) {
        return next(
          new ForbiddenError(403, "You can't do any exercise on there"),
        );
      }

      let exsistSection = await pool.query(
        "select * from sections where course_id=$1 and name=$2",
        [course_id, name],
      );

      if (exsistSection.rowCount) {
        return next(
          new ConfilictError(409, "Section Already Exsist With This Name"),
        );
      }

      await pool.query("insert into sections(course_id, name) values($1, $2)", [
        course_id,
        name,
      ]);

      return {
        status: 201,
        message: "Section Created",
      };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async updateSection(req, next) {
    try {
      const { sectionId } = req.params;
      const { name } = req.body;

      let exsistSection = await pool.query(
        "select * from sections where id=$1",
        [sectionId],
      );

      if (!exsistSection.rowCount) {
        return next(new NotFoundError(404, "Section Not Found"));
      }

      if (exsistSection.rows[0].id != sectionId) {
        return next(new NotFoundError(404, "Section Not Found"));
      }

      let exsistSectionName = await pool.query(
        "select * from sections where name=$1",
        [name],
      );

      if (exsistSectionName.rows[0].name == name) {
        return next(
          new NotFoundError(404, "Section Already Have With This Name"),
        );
      }

      let resData = await pool.query(
        `update sections set name=$1 where id=$2`,
        [name, sectionId],
      );

      console.log(resData.rows);
    } catch (error) {
      next(new InternalServerError(500, error));
      console.log(error);
    }
  }

  async deleteSection(req, next) {
    try {
      const { sectionId } = req.params;

      let exsistSection = await pool.query(
        "select * from sections where id=$1",
        [sectionId],
      );

      if (!exsistSection.rowCount) {
        return next(new NotFoundError(404, "Section Not Found"));
      }

      await pool.query("delete from sections where id=$1", [sectionId]);

      return { status: 200, message: "Section deleted" };
    } catch (error) {
      next(new InternalServerError(500, error));
      console.log(error);
    }
  }
}

const sectionService = new SectionService();
export default sectionService;
