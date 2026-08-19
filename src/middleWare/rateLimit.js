import rateLimit from "express-rate-limit";

export const golobalLimit = rateLimit({
    windowMs:1*60*1000,
    max:100,
    message:"too many requst"
})



export const loginLimit = rateLimit({
    windowMs:1*60*1000,
    max:10,
    message:"to many reqst (abi is route ki sabi line beyast hai)"
})

export const localLim = rateLimit({
    windowMs:1*60*1000,
    max:15,
    message:"too many reqst"
})