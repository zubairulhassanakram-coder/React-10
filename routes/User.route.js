import { Router } from "express"
import { getMe, loginUser, registerUser, logoutUser } from "../controllers/User.controller.js"
import isLoggedin from "../middlewares/isLoggedin.js"

const userRouter = Router()

userRouter.post("/register", registerUser)
userRouter.post("/login", loginUser)
userRouter.get("/get-me", isLoggedin, getMe)
userRouter.post("/logout", isLoggedin, logoutUser)

    

export default userRouter;