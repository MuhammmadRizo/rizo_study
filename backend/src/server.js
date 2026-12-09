import express from "express";
import fileUpload from "express-fileupload";
import { configDotenv } from "dotenv";
import appRouter from "./routers/index.js";
import fs from "fs";
import { join } from "path";

configDotenv();

const app = express();
app.use(express.json());
app.use(fileUpload());
app.use(appRouter);
app.use(express.static("/uploads"));
app.use(express.static("/images"));
app.use(express.static("/materials"));
app.use(express.static("/tasks"));
app.use(express.static("/videos"));

app.use((error, req, res, next) => {
  if (error.status < 500) {
    return res.status(error.status).json({
      status: error.status,
      message: error.message,
    });
  } else {
    fs.appendFileSync(
      join(process.cwd(), "src", "logs", "logger.txt"),
      `[${new Date().toLocaleString()} | ${req.method} | ${req.url} | ${error.name} | ${error.message}]\n`,
    );
    return res.status(error.status).json({
      status: error.status,
      message: "Internal Server Error",
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`server is running ${process.env.PORT}`);
});
