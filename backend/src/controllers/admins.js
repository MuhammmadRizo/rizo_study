import adminServiece from "../services/admins.js";

class AdminController {
  async addNewAdmin(req, res) {
    let resData = await adminServiece.addNewAdmin(req);

    return res.status(resData.status).json(resData);
  }

  async getAllAdmins(req, res) {
    let resData = await adminServiece.getAllAdmins();

    return res.status(resData.status).json(resData);
  }

  async updateAdmin(req, res) {
    let resData = await adminServiece.updateAdminInfo(req);

    return res.status(resData.status).json(resData);
  }

  async deleteAdmin(req, res) {
    let resData = await adminServiece.deleteAdmin(req);

    return res.status(resData.status).json(resData);
  }
}

const adminController = new AdminController();

export default adminController;
