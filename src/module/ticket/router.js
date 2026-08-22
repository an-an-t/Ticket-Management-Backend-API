import express from "express";
import { createNewTicket,
    byUserTkt,
    fetchSingleTicket,
    updateTikt,
    deleteTikt,
    assignAgent,
    allTickets,
    newTicketByUsers,
    updateTicketInfo
 } from "./controller.js";

 import { localLim } from "../../middleWare/rateLimit.js";
 import { authVerefey } from "../../middleWare/auth.vrfy.js";
 import { authRole } from "../../middleWare/auth.role.midd.js";

const router = express.Router()

router.post("/bookticket",localLim,authVerefey,createNewTicket)
router.get("/my-tickets/:id",localLim,authVerefey,byUserTkt)
router.get('/:id',localLim,authVerefey,fetchSingleTicket);
router.put('/update/:id',localLim,authVerefey,updateTikt); 
router.delete('/:id',localLim,authVerefey, authRole('Admin'), deleteTikt);
router.get('/all',localLim,authVerefey, authRole('Admin'), allTickets);


//v1

router.post("/booking-ticket",localLim,authVerefey,newTicketByUsers)
router.put("/update-ticket/:id",localLim,authVerefey,updateTicketInfo)


// New Route: Only Admins can assign an agent to a ticket
router.patch('/:id/assign',localLim,authVerefey, authRole('Admin'), assignAgent);


export default router