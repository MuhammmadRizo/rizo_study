import courserSevice from "../services/courses.js";

class CourseController {
  async getCourses(req, res, next) {
    let resData = await courserSevice.getCourseService(next);

    return res.status(resData.status).json(resData);
  }

  async createCourse(req, res, next) {
    let resData = await courserSevice.createCourseService(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async updateCourse(req, res, next) {
    let resData = await courserSevice.updateCourseService(req, next);

    return res.status(resData.status).json(resData);
  }

  async deleteCourse(req, res, next) {
    let resData = await courserSevice.deleteCourseService(req, next);

    return res.status(resData.status).json(resData);
  }
}

const courseController = new CourseController();
export default courseController;
