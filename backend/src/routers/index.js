import express from "express";
import teacherRouter from "./teachers.js";
import adminRouter from "./admins.js";
import categoryRouter from "./categories.js";
import courseRouter from "./courses.js";

const router = express.Router();

router.use("/api/v1", teacherRouter);
router.use("/api/v1", adminRouter);
router.use("/api/v1", categoryRouter);
router.use("/api/v1", courseRouter);

export default router;
