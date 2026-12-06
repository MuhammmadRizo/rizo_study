import { lessonAddSchema, updateLessonSchema } from "../utils/validation.js";

export default {
  lessonAddSchema: (req, res, next) => {
    const { error } = lessonAddSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },

  updateLessonSchema: (req, res, next) => {
    const { error } = updateLessonSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },
};
