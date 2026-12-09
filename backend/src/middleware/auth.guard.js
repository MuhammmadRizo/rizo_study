import {
  BadRequestError,
  InternalServerError,
  UnauthorizationError,
} from "../utils/errors.js";
import JWT from "jsonwebtoken";

export default (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return next(new UnauthorizationError(401, "Unauthorized"));
    }

    const user = JWT.verify(token, process.env.JWT_SECRET);

    req.user = user;
    return next();
  } catch (error) {
    if (error.name == "JsonWebTokenError") {
      next(new BadRequestError(400, error));
    }

    if (error.name == "TokenExpiredError") {
      next(new BadRequestError(400, error));
    }

    next(new InternalServerError(500, error));
  }
};
