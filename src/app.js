import express from "express";
import router from "./module/auth/router.js";
import cookieParser from "cookie-parser";
import userRouter from "./module/user/router.js";
import ticketRouter from "./module/ticket/router.js";
import commentRouter from "./module/comments/router.js";
import { errorHandler } from "./middleWare/global.error.js";
import { ApiError } from "./utils/ApiError.js";
import helmet from "helmet";


const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(helmet())
app.use(errorHandler)

app.get("/", (req, res) => {
    res.json({ success: true, message: "support ticket management is running" })
})


app.use("/api/authrigestion", router)
app.use("/api/authinfo/user", userRouter)
app.use("/api/auth/user/ticket", ticketRouter)
app.use("/api/auth/user/comment", commentRouter)



app.all("/api/{*splat}", (req, res, next) => {
    next(new ApiError(404, "Route not found"))
})
export default app;
