import sectionService from "../services/section.js";

class SectionController {
  async getSectionsById(req, res, next) {
    let resData = await sectionService.getSectionsById(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }

  async addSection(req, res, next) {
    let resData = await sectionService.addSection(req, next);

    if (resData) {
      return res.status(resData.status).json(resData);
    }
  }
}

const sectionController = new SectionController();
export default sectionController;
