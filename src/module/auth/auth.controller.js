import { registerService,loginService } from "./auth.service.js"
import {ApiError} from "../../utils/ApiError.js"
import {success} from "../../utils/apiResponse.js"


export const userNew = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const data = { name, email, password }

        const result = await registerService(data)

        if (result.affectedRows === 0) {
            throw new ApiError(400,"User not registered")
        }

        return success(res, 200, "User registered successfully")

    } catch (error) {
        console.log(error)
        throw new ApiError(500,error.message)
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        const data = { email, password }

        const result = await loginService(data)


        res.cookie("nhibatauga", result, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 15 * 60 * 1000
        })
        return success(res, 200, "User logged in successfully")

    } catch (error) {
        console.log(error)
        throw new ApiError(500,error.message)
    }
}

export const logoutUser = async (req, res) => {
    try {
        res.clearCookie("token");
        return success(res, 200, "User logged out successfully")
    } catch (error) {
        console.log(error)
        throw new ApiError(500,error.message)
    }
}