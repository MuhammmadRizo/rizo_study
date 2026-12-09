import { materialAddSchema, updateMaterialSchema } from "../utils/validation.js";

export default {
  materialAddSchema: (req, res, next) => {
    const { error } = materialAddSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },

  updateMaterialSchema: (req, res, next) => {
    const { error } = updateMaterialSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ status: 400, message: error.message });
    }

    return next();
  },
};
