import {
    updateUserInfo,
    updatePassword,
    emailExists
} from "./query.js"
import bcrypt from "bcrypt"
import {ApiError} from "../../utils/ApiError.js"
export const upService = async (data) =>{
    try{
  
      if(!data.userid){ 
        return new ApiError(400, "user_id not found")}
          
        const row =await updateUserInfo([data.name,data.email,data.userid])

        if(row.affectedRows ===0){
            return new ApiError(400, "failed to update")
        }

      return {row,statusCode:200,message:"User updated successfully"}

    }catch(error){
        console.log(error)
    }
}

export const upPasswordService = async (data) =>{
    try{

        const [rows]= await emailExists([data.email])

         
        if(!data.oldPassword||!data.newPassword){
            return new ApiError(400,"aal filled requried enter  both filed")
        }

        const passChack = await bcrypt.compare(data.oldPassword,rows.password)

        if(!passChack){
            return new ApiError(400, "worng password enter in change")
        }

        const passHassh = await bcrypt.hash(data.newPassword,10)

        const row = await updatePassword([passHassh,data.user_id])

        if(row.affectedRows===0){
            return new ApiError(400,"faild to update")
        }

        return {row,statusCode:200,message:"Password updated successfully"}
        
    }catch(error){
        console.log(error)
    }
}

