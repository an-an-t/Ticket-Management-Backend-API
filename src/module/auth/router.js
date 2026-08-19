import {userNew,loginUser,logoutUser} from "./auth.controller.js";
import express from "express";
import { userRegisterValidation,validate } from "../../middleWare/validation.js";
import { golobalLimit,loginLimit ,localLim} from "../../middleWare/rateLimit.js";
import { authRole } from "../../middleWare/auth.role.midd.js";

const router = express.Router();

router.post("/auth/registration",golobalLimit,userRegisterValidation, validate, userNew);
router.post("/auth/loginuser", loginLimit, loginUser);
router.post("/auth/login", loginLimit,authRole(["Agent","Admin"]), loginUser);
router.post("/auth/logout",loginLimit, logoutUser);

export default router