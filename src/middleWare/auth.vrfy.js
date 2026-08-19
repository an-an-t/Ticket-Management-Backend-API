
import jwt from "jsonwebtoken"
import { config } from "../config/env.js"


export const authVerefey = async (req,res,next)=>{
    try {
        const tokenchack = req.cookies.nhibatauga

       if(!tokenchack){
        return res.status(404).json({
            message:"token not found",
            status:"404 not found"
        })
       }

       const verefeyToken = jwt.verify(tokenchack,config.SECRET_KEY)

     req.user = verefeyToken

    next()

    } catch (error) {
        console.log(error)
    }
}
