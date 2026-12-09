import taskService from "../services/tasks.js";

class TaskController {
  async getTask(req, res, next) {
    let resData = await taskService.getTask(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async addTask(req, res, next) {
    let resData = await taskService.addTask(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async updateTask(req, res, next) {
    let resData = await taskService.updateTask(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async deleteTask(req, res, next) {
    let resData = await taskService.deleteTask(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const taskController = new TaskController();
export default taskController;
