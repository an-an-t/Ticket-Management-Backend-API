
import {
    createTicketService,
    byUserTktService,
    fetchTicketByIdService,
    updateTicketService,
    deleteTicketService,
    assignTicketToAgentService,
    allTicketsService
} from "./service.js";
import { ApiError } from "../../utils/ApiError.js";
import {success} from "../../utils/apiResponse.js"


export const createNewTicket = async (req, res) => {
    try {
        const { title, description, priority } = req.body;
        const createdBy = req.user.id;
        const data = { title, description, priority, createdBy }
        const result = await createTicketService(data);
        if (!result) { return new ApiError(400,"Failed to create ticket")}
        return success(res, 201, "Ticket created successfully", { id: result.insertId });
    } catch (error) {throw new ApiError(500,error.message);}
};

export const allTickets = async(req, res)=>{
    try{
    const role = req.user.role
    const userId = req.user.id
    const data = {role,userId}
    const result = await allTicketsService(data)
    if(!result){return new ApiError(400,"Failed to fetch tickets")}
    return success(res, 200, "Tickets fetched successfully", result);
    }catch(error){
        throw new ApiError(500,error.message);
    }

}


export  const byUserTkt = async (req,res)=>{
    try {
    const ticketId = req.params.id
    const role = req.user.role
    const userId = req.user.id
        const data = {ticketId,role,userId}
        const result = await byUserTktService(data);
        if (!result) {return new ApiError(404,"Failed to fetch tickets")}
        return success(res, 200, "Tickets fetched successfully", result);
    } catch (error) {throw new ApiError(500,error.message);}
}

export const fetchSingleTicket = async(req,res)=>{
    try {
        const role = req.user.role
        const userId = req.user.id
        const ticketId = req.params.id
         const data = {ticketId,role,userId}

        const result = await fetchTicketByIdService(data)
        if(!result){return new ApiError(400,"faild to get ticket")}
       return success(res, 200, "Ticket fetched successfully", result);
    } catch (error) {throw new ApiError(500,error.message);}
}

export const updateTikt = async(req,res)=>{
    try {
        const {title, description, priority, status}=req.body
        const userId = req.user.id
        const ticketId = req.params.id
        const role = req.user.role
        const data = {title, description, priority, status, userId ,role,ticketId}

        const row = await updateTicketService(data)
        if(!row){return new ApiError(400,"faild to update data")}
    return success(res, 201, "Ticket updated successfully", row);
    } catch (error) {throw new ApiError(500,error.message);}
}

export const deleteTikt = async(req,res) =>{
  try{
    const ticketId = req.params.id
    const data = {ticketId}

    const rows= await deleteTicketService(data)
    if(!rows){return new ApiError(400,"faild to remove")}
    return success(res, 200, "Ticket deleted successfully");
  }catch(error){throw new ApiError(500,error.message);}
}



export const assignAgent = async (req, res) => {
    try {
        const ticketId = req.params.id;
        const { agentId } = req.body;

        const data ={ticketId,agentId}
        const result = await assignTicketToAgentService(data)
        if(result.status==404){return new ApiError(404,result.message)}
        return success(res, 200, "Ticket assigned successfully", result);

    } catch (error) {throw new ApiError(500,error.message);}
};
