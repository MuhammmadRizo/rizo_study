import courseSevice from "../services/courses.js";

class CourseController {
  async getCourses(req, res) {
    let resData = await courseSevice.getCourseService();

    return res.status(resData.status).json(resData);
  }

  async createCourse(req, res) {
    let resData = await courseSevice.createCourseService(req);

    return res.status(resData.status).json(resData);
  }

  async updateCourse(req, res) {
    let resData = await courseSevice.updateCourseService(req);

    return res.status(resData.status).json(resData);
  }

  async deleteCourse(req, res) {
    let resData = await courseSevice.deleteCourseService(req);

    return res.status(resData.status).json(resData);
  }
}

const courseController = new CourseController();
export default courseController;
