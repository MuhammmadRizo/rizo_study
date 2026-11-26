import express from "express";
import { configDotenv } from "dotenv";
import adminRouter from "./routers/admins.js";
import teacherRouter from "./routers/teachers.js"

configDotenv();

const app = express();
app.use(express.json());
app.use(adminRouter);
app.use(teacherRouter)

app.listen(process.env.PORT, () => {
  console.log(`server is running ${process.env.PORT}`);
});
