import { createCategorySchema, updateCategorySchema } from "../utils/validation.js";

export default {
  createCategorySchema: (req, res, next) => {
    const { error } = createCategorySchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },

    updateCategorySchema: (req, res, next) => {
    const { error } = updateCategorySchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },
};
