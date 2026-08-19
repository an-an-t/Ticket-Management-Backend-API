import { 
    createTicket, 
    getAllTickets, 
    getTicketsByUser, 
    getTicket, 
    updateTicket, 
    deleteTicket,
    assignTicketToAgent
} from "./query.js"
import { ApiError } from "../../utils/ApiError.js";


export const createTicketService =async (data) => {
   try {
        if (!data.title || !data.description) {
            return new ApiError(400,"Title and description are required");
        }

        const ticketData = [data.title, data.description, data.priority || 'low', data.createdBy];
        
        const result = await createTicket(ticketData);
        return result;
   } catch (error) {
     console.log(error);
   }
}

export const byUserTktService = async (data)=>{
    try {
        const result = await getTicketsByUser([data.ticketId]);
        if (!result) {
            return new ApiError(404,"Ticket not found");
        }
        const ticket = await getTicket(data.ticketId)
        if (data.role === 'Customer' && ticket.created_by !== data.userId) {
            return new ApiError(403, 'Access denied. You do not own this ticket.');
        }
        return ticket;
    } catch (error) {
        console.log(error);
    }
}

export const fetchTicketByIdService = async(data)=>{
    try {
        const row = await getTicket([data.userId])
     if (!row) {
            return new ApiError(404,"Ticket not found");
        }
        if (data.role === 'Customer' && ticket.created_by !== data.userId) {
            return new ApiError(403, "Access denied. You do not own this ticket.");
        }
        return row    
    } catch (error) {
        console.log(error)
    }
}

export const updateTicketService = async(data)=>{
    try {
        uid = data.userId
        if(!uid){
            return new ApiError(404,"user not found");
        }
        const result = await updateTicket([data.title, data.description, data.priority, data.status, uid])
        if(result.affectedRows ===0){
            return new ApiError(400,"failed to update");
        }
        if (data.role === 'Customer' && ticket.created_by !== uid) {
            return new ApiError(403, "Access denied. You do not own this ticket.");
        }
        return result
        
    } catch (error) {
        console.log(error)
    }
}

export const deleteTicketService = async(data)=>{
    try {
        const uid = data.ticketId
        if(!uid){
            return new ApiError(404,"user not found");
        }
        const result = await deleteTicket([uid])
        if(result.affectedRows===0){
            return new ApiError(400,"failed to update");
        }
        return result
    } catch (error) {
        console.log(error)
    }
}


export const assignTicketToAgentService = async (data) => {
    try {
        if (!data.agentId) {
            return new ApiError(404,"agentId not found");
        }
        const result = await assignTicketToAgent([data.agentId, data.ticketId]);
        if (result.affectedRows === 0) {
            return new ApiError(404,"ticket not found");
        }
        return {status:201, message:"ticket assigned successfully"};
    } catch (error) {
        console.log(error)
    }
}

export const allTicketsService = async(data)=>{
    try {
         let tickets
        if (data.role === 'Admin' || data.role === 'Agent') {
            tickets = await getAllTickets();
        } else {
            tickets = await getTicketsByUser(data.userId);
        }
        return {status:200, data:tickets};
    } catch (error) {
        console.log(error)
    }
}