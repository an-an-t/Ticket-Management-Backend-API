import express  from "express";
import {
    updateUser,
    upPassword,
    removeUser,
    allUserInfo,
    delUser
} from "../user/user.controller.js"
import { localLim } from "../../middleWare/rateLimit.js";
import {authRole} from "../../middleWare/auth.role.midd.js";
import { authVerefey } from "../../middleWare/auth.vrfy.js";
const router = express.Router()




router.put("/auth/update",localLim,authVerefey,updateUser);

router.put("/auth/password",localLim,authVerefey,upPassword);

router.delete("/auth/delete",localLim,authVerefey,removeUser);

router.get("/auth/alluser",localLim,authVerefey,authRole(["Agent","Admin"]),allUserInfo);

router.delete("/auth/del/:id",localLim,authVerefey,authRole(["Admin"]),delUser)

export default router