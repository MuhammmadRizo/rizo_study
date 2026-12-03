import { sectionAddSchema, updateSectionSchema } from "../utils/validation.js";

export default {
  sectionAddSchema: (req, res, next) => {
    const { error } = sectionAddSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },

  updateSectionSchema: (req, res, next) => {
    const { error } = updateSectionSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },
};
