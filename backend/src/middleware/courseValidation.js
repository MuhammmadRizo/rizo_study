import { createCourseSchema, updateCourseSchema } from "../utils/validation.js";

export default {
  createCourseSchema: (req, res, next) => {
    const { error } = createCourseSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },

  updateCourseSchema: (req, res, next) => {
    const { error } = updateCourseSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },
};
