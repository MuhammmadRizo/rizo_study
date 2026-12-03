import { ForbiddenError } from "../utils/errors.js";

export default (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError(403, "You can't do any exercises"));
    }

    return next();
  };
};
