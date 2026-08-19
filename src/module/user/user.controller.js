import { upService,
    upPasswordService,
 } from "./user.service.js"
import { deleteUser ,getAllUser} from "./query.js"
import { ApiError } from "../../utils/ApiError.js"
import { success } from "../../utils/apiResponse.js"


export const updateUser =async (req,res)=>{
    try {
        const {name,email}=req.body
        const userid = req.user.id
        const data = {name,email,userid}
        const result = await upService(data)

        if(result.affectedRows === 0){
        return new ApiError(400,"user not updated")
   }

   return success(res, 200, "user updated successfully", data);

    } catch (error) {
        throw new ApiError(500,error.message);
    }
}

export const upPassword = async (req,res)=>{
    try {
        const {oldPassword,newPassword}=req.body
        const user_id = req.user.id
        const email = req.user.email 
        const data = {oldPassword,newPassword,user_id,email}
        
        const result = await upPasswordService(data)
        if(result.affectedRows === 0){
        return new ApiError(400,"user not updated")
   }
   return success(res, 200, "user updated successfully");

    } catch (error) {
        throw new ApiError(500,error.message);
    }
}

export const removeUser =async (req,res) =>{
    try{
         const rows = await deleteUser(req.user.id)

         if(rows.affectedRows === 0){
            return new ApiError(400,"user not deleted")
         }
         return success(res, 200, "user deleted successfully");
    }catch(error){
        console.log(error)
        throw new ApiError(500,error.message);
    }
}

export const allUserInfo =async (req,res) =>{
    try {
        const limit = Number(req.query.limit)
        const page = Number(req.query.page)
        const offset = (page-1)*limit
        const [rows] = await getAllUser(limit,offset)

        if(!rows){
            return new ApiError(400,"user not found")
        }
        return success(res, 200, "user info", data);
    } catch (error) {
        throw new ApiError(500,error.message);
    }
}


export const delUser = async(req,res)=>{
    try {
        const id = req.params.id
        const [rows] = await deleteUser([id])

        if(rows.affectedRows === 0){
            return new ApiError(400,"user not deleted")
        }
        return success(res, 200, "user deleted successfully");
    } catch (error) {
        console.log(error)
        throw new ApiError(500,error.message);
    }
}