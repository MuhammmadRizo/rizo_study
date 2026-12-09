import pool from "../config/db.js";
import fs from "fs"
import {
  BadRequestError,
  InternalServerError,
  NotFoundError,
} from "../utils/errors.js";
import { extname, join } from "path";

class TaskService {
  async getTask(req, next) {
    try {
      const { lessonId } = req.params;

      let exsistTasks = await pool.query(
        "select * from tasks where lesson_id=$1",
        [lessonId],
      );

      return { status: 200, data: exsistTasks.rows };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async addTask(req, next) {
    try {
      const { task_file } = req.files;
      const { lesson_id, task_name } = req.body;

      let taskFileName = Date.now() + extname(task_file.name);

      let exsistLesson = await pool.query("select * from lessons where id=$1", [
        lesson_id,
      ]);

      if (!exsistLesson.rowCount) {
        return next(new NotFoundError(404, "Lesson Not Found"));
      }

      await pool.query(
        "insert into tasks(lesson_id, task_name, task_file) values($1, $2, $3)",
        [lesson_id, task_name, taskFileName],
      );

      task_file.mv(
        join(process.cwd(), "src", "uploads", "tasks", taskFileName),
        (err) => {
          next(new InternalServerError(500, err));
        },
      );

      return { status: 201, message: "Task created" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async updateTask(req, next) {
    try {
      const { taskId } = req.params;
      const { task_name } = req.body;
      const { task_file } = req.files;

      const exsistTask = await pool.query("select * from tasks where id=$1", [
        taskId,
      ]);

      if (!exsistTask.rowCount) {
        return next(new NotFoundError(404, "Task Not Found With This ID"));
      }

      const oldTask = exsistTask.rows[0];

      let taskFileName = oldTask.task_file;
      if (task_file) {
        taskFileName = Date.now() + extname(task_file.name);
      }

      const updatedTask = await pool.query(
        "update tasks set task_name=$1, task_file=$2 where id=$3",
        [task_name ?? oldTask.task_name, taskFileName, taskId],
      );

      if (task_file) {
        task_file.mv(
          join(process.cwd(), "src", "uploads", "tasks", taskFileName),
          (err) => {
            console.log(err);
          },
        );

        if (oldTask.task_file) {
          const oldTaskPath = join(
            process.cwd(),
            "src",
            "uploads",
            "tasks",
            oldTask.task_file,
          );
          fs.unlinkSync(oldTaskPath);
        }
      }

      return { status: 200, message: "Course Updated Successfully" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }

  async deleteTask(req, next) {
    try {
      const { taskId } = req.params;

      let exsistTask = await pool.query("select * from tasks where id=$1", [
        taskId,
      ]);

      if (!exsistTask.rowCount) {
        return next(new NotFoundError(404, "Task not found"));
      }

      await pool.query("delete from tasks where id=$1", [taskId]);

      return { status: 200, message: "Task deleted" };
    } catch (error) {
      next(new InternalServerError(500, error));
    }
  }
}

const taskService = new TaskService();
export default taskService;
