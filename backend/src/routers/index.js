import express from "express";
import teacherRouter from "./teachers.js";
import adminRouter from "./admins.js";
import categoryRouter from "./categories.js";
import courseRouter from "./courses.js";
import authRouter from "./auth.js";
import sectionRouter from "./sections.js";
import lessonRouter from "./lessons.js";

const router = express.Router();

router.use("/api/v1", teacherRouter);
router.use("/api/v1", adminRouter);
router.use("/api/v1", categoryRouter);
router.use("/api/v1", courseRouter);
router.use("/api/v1", authRouter);
router.use("/api/v1", sectionRouter);
router.use("/api/v1", lessonRouter);

export default router;
