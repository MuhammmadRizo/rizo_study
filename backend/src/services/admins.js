import pool from "../config/db.js";
import argon from "argon2";

class AdminService {
  async addNewAdmin(req) {
    const { fullname, phone, password } = req.body;

    let hashPass = await argon.hash(password);

    await pool.query(
      "insert into admins(fullname, phone, password) values($1,$2,$3)",
      [fullname, phone, hashPass],
    );

    return { status: 200, message: "Admin added" };
  }

  async getAllAdmins() {
    let resData = await pool.query("select * from admins");

    return { status: 200, data: resData.rows };
  }

  async updateAdminInfo(req) {
    const { adminId } = req.params;
    const { fullname, phone } = req.body; // demak agar tahxirlash profil dan emas balki super admin tomonidan amalga oshirilsa faqat shu ikkovi o'zgartira olishi kerak

    let getAdmins = await pool.query("select * from admins where id=$1", [
      adminId,
    ]);

    if (!getAdmins.rowCount) {
      return { status: 400, message: "ADMIN not found" };
    }

    let info = fullname ? `fullname='${fullname}'` : "";
    info += phone
      ? fullname
        ? ", " + `phone='${phone}'`
        : `phone='${phone}'`
      : "";

    let resData = await pool.query(`update admins set ${info} where id=$1`, [
      adminId,
    ]);

    return { status: 200, message: "Admin updated" };
  }

  async deleteAdmin(req) {
    const { adminId } = req.params;

    let getAdmins = await pool.query("select * from admins where id=$1", [
      adminId,
    ]);

    if (!getAdmins.rowCount) {
      return { status: 404, message: "Admin not found" };
    }

    pool.query("delete from admins where id=$1", [adminId]);

    return { status: 200, message: "admin deleted successfully" };
  }
}

const adminServiece = new AdminService();

export default adminServiece;
