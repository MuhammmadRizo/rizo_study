import argon from "argon2";
import JWT from "jsonwebtoken";
import pool from "../config/db.js";
import {
  ConfilictError,
  InternalServerError,
  NotFoundError,
} from "../utils/errors.js";

class AuthService {
  async login(req, next) {
    try {
      const { phone, password } = req.body;

      let exsistUser = await pool.query("select * from admins where phone=$1", [
        phone,
      ]);

      if (!exsistUser.rowCount) {
        exsistUser = await pool.query("select * from teachers where phone=$1", [
          phone,
        ]);

        if (!exsistUser.rowCount) {
          exsistUser = await pool.query(
            "select * from students where phone=$1",
            [phone],
          );

          if (!exsistUser.rowCount) {
            next(new NotFoundError(404, "User Not Found"));
          }
        }
      }

      if (!(await argon.verify(exsistUser.rows[0].password, password))) {
        next(new NotFoundError(404, "User Not Found"));
      }

      let usersRow = exsistUser.rows[0];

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

  async register(req, next) {
    try {
      const { fullname, phone, password } = req.body;

      let exsistUser = await pool.query(
        "select * from students where phone=$1",
        [phone],
      );

      if (!exsistUser.rowCount) {
        exsistUser = await pool.query("select * from admins where phone=$1", [
          phone,
        ]);

        if (!exsistUser.rowCount) {
          exsistUser = await pool.query(
            "select * from teachers where phone=$1",
            [phone],
          );
        }
      }

      if (exsistUser.rowCount) {
        return next(new ConfilictError(409, "user already have"));
      }

      let hashPas = await argon.hash(password);

      let user = pool.query(
        "insert into students(fullname, phone, password) values($1, $2, $3)",
        [fullname, phone, hashPas],
      );

      return {
        status: 201,
        message: "You registred successfully",
        role: user.role,
        accesToken: JWT.sign(
          { id: user.id, phone: user.phone, role: user.role },
          process.env.JWT_SECRET,
          { expiresIn: "30m" },
        ),
        refreshToken: JWT.sign(
          { id: user.id, phone: user.phone, role: user.role },
          process.env.JWT_SECRET,
          { expiresIn: "24h" },
        ),
      };
    } catch (error) {}
  }
}

const authService = new AuthService();
export default authService;
