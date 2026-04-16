import express from "express";
import dotenv from "dotenv";
import connectDB from "./utils/connectDB.js";
import userRouter from "./routes/User.route.js";
import taskRouter from "./routes/Task.route.js"
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB()

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/user", userRouter)
app.use("/api/v1/task", taskRouter)


app.listen(PORT, () => {
    console.log("🌀server is running");
});
