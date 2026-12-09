import { taskAddSchema, updateTaskSchema } from "../utils/validation.js";

export default {
  taskAddSchema: (req, res, next) => {
    const { error } = taskAddSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },

  updateTaskSchema: (req, res, next) => {
    const { error } = updateTaskSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },
};
