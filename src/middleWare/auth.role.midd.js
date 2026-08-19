
export const authRole = (arr) => {
    return(req,res,next)=>{
    
        const role = req.user.role

        if(!role){
            return res.status(401).json({
                message:"enter you're role"
            })
        }

        if(arr.includes(role)){
            return res.status(200).json({
                message:"You are authorized to access "
            })
        } 

        if(!arr.includes(role)){
            return res.status(403).json({
                message:"You are not authorized to access this resource"
            })
        }
      next()
    }
}
