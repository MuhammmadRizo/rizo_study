import lessonService from "../services/lessons.js";

class LessonController {
  async getLessons(req, res, next) {
    let resData = await lessonService.getLessons(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async addNewLesson(req, res, next) {
    let resData = await lessonService.addNewLesson(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async updateLesson(req, res, next) {
    let resData = await lessonService.updateLesson(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async deleteLesson(req, res, next) {
    let resData = await lessonService.deleteLesson(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const lessonController = new LessonController();
export default lessonController;
