import Joi from "joi";

export const addAdminSchema = Joi.object({
  fullname: Joi.string().trim().required(),
  phone: Joi.string()
    .pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/)
    .required(),
  password: Joi.string().alphanum().min(6).required(),
});

export const updateAdminSchema = Joi.object({
  fullname: Joi.string().trim(),
  phone: Joi.string().pattern(
    /^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/,
  ),
});

export const teacherAddSchema = Joi.object({
  fullname: Joi.string().trim().required(),
  phone: Joi.string()
    .pattern(/^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/)
    .required(),
  password: Joi.string().alphanum().min(6).required(),
  experience: Joi.number().required(),
  job: Joi.string().required(),
  site: Joi.required(),
});

export const updateTeacherSchema = Joi.object({
  fullname: Joi.string().trim(),
  phone: Joi.string().pattern(
    /^998(9[012345789]|3[3]|7[1]|8[8]|5[0])[0-9]{7}$/,
  ),
});

export const createCategorySchema = Joi.object({
  category_name: Joi.string().trim().required(),
});

export const updateCategorySchema = Joi.object({
  category_name: Joi.string().trim().required(),
});

export const createCourseSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  level: Joi.string().valid("beginner", "intermediate", "advanced").required(),
  price: Joi.string().alphanum().required(),
  category_id: Joi.string().required(),
});

export const updateCourseSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string(),
  level: Joi.string().valid("beginner", "intermediate", "advanced").required(),
  price: Joi.string().alphanum().required(),
  category_id: Joi.string().required(),
});

export const sectionAddSchema = Joi.object({
  course_id: Joi.number().required(),
  name: Joi.string().required(),
});

export const updateSectionSchema = Joi.object({
  name: Joi.string().required(),
});

export const lessonAddSchema = Joi.object({
  section_id: Joi.string().alphanum().required(),
  name: Joi.string().required(),
  description: Joi.string().alphanum(),
});

export const updateLessonSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().alphanum(),
});
