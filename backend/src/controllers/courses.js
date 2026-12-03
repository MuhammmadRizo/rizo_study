import courseSevice from "../services/courses.js";

class CourseController {
  async getCourses(req, res, next) {
    let resData = await courseSevice.getCourseService(next);

    return res.status(resData.status).json(resData);
  }

  async createCourse(req, res, next) {
    let resData = await courseSevice.createCourseService(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async updateCourse(req, res, next) {
    let resData = await courseSevice.updateCourseService(req);

    return res.status(resData.status).json(resData);
  }

  async deleteCourse(req, res, next) {
    let resData = await courseSevice.deleteCourseService(req);

    return res.status(resData.status).json(resData);
  }
}

const courseController = new CourseController();
export default courseController;
