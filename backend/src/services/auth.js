import argon from "argon2";
import JWT from "jsonwebtoken";
import pool from "../config/db.js";
import { InternalServerError, NotFoundError } from "../utils/errors.js";

class AuthService {
  async login(req, next) {
    try {
      const { phone, password } = req.body;

      let exsisUser = await pool.query("select * from admins where phone=$1", [
        phone,
      ]);

      if (!exsisUser.rowCount) {
        exsisUser = await pool.query("select * from teachers where phone=$1", [
          phone,
        ]);

        if (!exsisUser.rowCount) {
          next(new NotFoundError(404, "User Not Found"));
        }
      }

      if (!(await argon.verify(exsisUser.rows[0].password, password))) {
        next(new NotFoundError(404, "User Not Found"));
      }

      let usersRow = exsisUser.rows[0];

      return {
        status: 201,
        message: "You login successfully",
        role: usersRow.role,
        accesToken: JWT.sign(
          { id: usersRow.id, phone: usersRow.phone, role: usersRow.role },
          process.env.JWT_SECRET,
          { expiresIn: "30m" },
        ),
        refreshToken: JWT.sign(
          { id: usersRow.id, phone: usersRow.phone, role: usersRow.role },
          process.env.JWT_SECRET,
          { expiresIn: "24h" },
        ),
      };
    } catch (error) {
      next(new InternalServerError(500, "Internal Server Error"));
    }
  }
}

const authService = new AuthService();
export default authService;
