import pool from "../config/db.js";
import {
  BadRequestError,
  InternalServerError,
  NotFoundError,
} from "../utils/errors.js";
import { extname, join } from "path";
import fs from "fs"

class MaterialService {
  async getMaterials(req, next) {
    try {
      const { lessonId } = req.params;

      let exsistMaterials = await pool.query(
        "select * from materials where lesson_id=$1",
        [lessonId],
      );

      return { status: 200, data: exsistMaterials.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async addMaterial(req, next) {
    try {
      const { material_files } = req.files;
      const { lesson_id, description } = req.body;

      if (!material_files) {
        return next(
          new BadRequestError(
            400,
            "Please attach Material File it is important",
          ),
        );
      }

      let materialName = Date.now() + extname(material_files.name);

      let exsistLesson = await pool.query("select * from lessons where id=$1", [
        lesson_id,
      ]);

      if (!exsistLesson.rowCount) {
        return next(new NotFoundError(404, "Lesson Not Found"));
      }

      await pool.query(
        "insert into materials(lesson_id, description, material_files) values($1, $2, $3)",
        [lesson_id, description, materialName],
      );

      material_files.mv(
        join(process.cwd(), "src", "uploads", "materials", materialName),
        (err) => {
          next(new InternalServerError(500, err));
        },
      );

      return { status: 201, message: "Material added" };
    } catch (error) {
      console.log(error);
      next(new InternalServerError(500, error));
    }
  }

  async updateMaterial(req, next) {
    try {
      const { materialId } = req.params;
      const { description } = req.body;
      const { material_files } = req.files;

      const exsistMaterial = await pool.query(
        "select * from materials where id=$1",
        [materialId],
      );

      if (!exsistMaterial.rowCount) {
        return next(new NotFoundError(404, "Material Not Found With This ID"));
      }

      const oldMaterial = exsistMaterial.rows[0];

      let materialName = oldMaterial.material_files;
      if (material_files) {
        materialName = Date.now() + extname(material_files.name);
      }

      const updatedMaterial = await pool.query(
        "update materials set material_files=$1, description=$2 where id=$3",
        [materialName, description ?? oldCourse.description, materialId],
      );

      if (material_files) {
        material_files.mv(
          join(process.cwd(), "src", "uploads", "materials", materialName),
          (err) => {
            console.log(err);
          },
        );

        if (oldMaterial.material_files) {
          const oldMaterialPath = join(
            process.cwd(),
            "src",
            "uploads",
            "materials",
            oldMaterial.material_files,
          );
          fs.unlinkSync(oldMaterialPath);
        }
      }

      return { status: 200, message: "Course Updated Successfully" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async deleteMaterial(req, next) {
    try {
      const { materialId } = req.params;

      let exsistMaterial = await pool.query(
        "select * from materials where id=$1",
        [materialId],
      );

      if (!exsistMaterial.rowCount) {
        return next(new NotFoundError(404, "Material not found"));
      }

      await pool.query("delete from materials where id=$1", [materialId]);

      return { status: 200, message: "Material deleted" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }
}

const materialService = new MaterialService();
export default materialService;
