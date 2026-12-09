import studentService from "../services/students.js";

class StudentController {
  async getStudents(req, res, next) {
    let resData = await studentService.getStudents(next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async getMyCourses(req, res, next) {
    let resData = await studentService.getMyCourses(next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async deletStudent(req, res, next) {
    let resData = await studentService.deletStudent(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const studentController = new StudentController();
export default studentController;
