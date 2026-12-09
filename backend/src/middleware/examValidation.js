import { examAddSchema, updateExamSchema } from "../utils/validation.js";

export default {
  examAddSchema: (req, res, next) => {
    const { error } = examAddSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },

  updateExamSchema: (req, res, next) => {
    const { error } = updateExamSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },
};
