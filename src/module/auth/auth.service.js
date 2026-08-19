import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { emailExists, userRegister } from "./query.js";
import {ApiError} from "../../utils/ApiError.js"
import { config } from "../../config/env.js"


export const registerService = async (data) => {
    try {
        const info = await emailExists(data.email);

        if (info.length > 0) {
            throw new ApiError(400,"Email already exists")
        }
        const hashPassword = await bcrypt.hash(data.password, 10);
        const result = await userRegister([data.name, data.email, hashPassword]);

        return result
    } catch (error) {throw error}
}

export const loginService = async (data) => {
    try {
        const infop = await emailExists(data.email);

        if (infop.length === 0) {
            throw new ApiError(404,"Email not found")
        }
        const info =infop[0]
        const hashPassword = await bcrypt.compare(data.password, info.password);

        if (!hashPassword) {
            throw new ApiError(401,"Invalid password")
        }

    
        const token = jwt.sign(
            {
                id: info.id,
                name: info.name,
                email: info.email,
                role: info.role,
                createdAt: info.createdAt,
                updatedAt: info.updatedAt
            },
            config.SECRET_KEY,
            { expiresIn: config.EXPIRESIN }
        )
        return token;
    } catch (error) {throw new ApiError(500,error.message);}
}