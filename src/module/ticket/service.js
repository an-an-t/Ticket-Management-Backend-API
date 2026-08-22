import { 
    createTicket, 
    getAllTickets, 
    getTicketsByUser, 
    getTicket, 
    updateTicket, 
    deleteTicket,
    assignTicketToAgent,
    createNewTicket,
    updateNewTicket
} from "./query.js"
import { ApiError } from "../../utils/ApiError.js";


export const createTicketService =async (data) => {
   try {
        if (!data.title || !data.description) {
            return new ApiError(400,"Title and description are required");
        }

        const ticketData = [data.title, data.description, data.priority || 'low', data.createdBy];
        
        const result = await createTicket(ticketData);
        return {result,statusCode:200,message:"Ticket created successfully"};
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
        return {ticket,statusCode:200,message:"Ticket fetched successfully"};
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
        return {row,statusCode:200,message:"Ticket fetched successfully"}   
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
        return {statusCode:200,message:"Ticket updated successfully",result}
        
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
            return new ApiError(400,"failed to delete");
        }
        return {statusCode:200,message:"Ticket deleted successfully",result}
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


// v1

export const bookingService = async(data)=>{
    try {
         if (!data.title || !data.description || !data.fromLocation || !data.toLocation || !data.departureDate) {
            return {statusCode:400,error:"Title and description are required"};
        }

        // 2. Pack the data matching the new insertTicket query:
        // [title, description, priority, from_location, to_location, departure_date, created_by]
        const ticketData = [
            data.title, 
            data.description, 
            data.priority || 'low', 
            data.fromLocation || null, 
            data.toLocation || null, 
            data.departureDate || null, 
            data.createdBy
        ];
        
        const result = await createNewTicket(ticketData);

        if(!result){
            return new ApiError(500,"Failed to create ticket");
        }
        
        return {statusCode:201,message:"Booking created successfully",ticketId:result.insertId}
    } catch (error) {
        console.log(error)
        throw new ApiError(500,error.message);
    }
}

export const updateTicketInfoService = async (data)=>{
    try {
        const ticket = await getTicket(data.id);
        if (!ticket) {
            return {statusCode:404,message:"Ticket not found"};
        }

        if (data.role === 'Customer' && ticket.created_by !== data.userId) {
            return {statusCode:403,message:"Access denied. You do not own this ticket."};
        }

        // 3. Pack the update data matching the new modifyTicket query:
        // [title, description, priority, status, from_location, to_location, departure_date, id]
        const updateData = [
            data.title !== undefined ? data.title : null,
            data.description !== undefined ? data.description : null,
            data.priority !== undefined ? data.priority : null,
            data.status !== undefined ? data.status : null,
            data.fromLocation !== undefined ? data.fromLocation : null,
            data.toLocation !== undefined ? data.toLocation : null,
            data.departureDate !== undefined ? data.departureDate : null,
            data.id
        ];

        const result = await updateNewTicket(updateData);

        if(!result){
            return {statusCode:500,message:"Failed to update ticket"}
        }
        
        return {statusCode:200,message:"Booking updated successfully",updatedRows:result.affectedRows}
    } catch (error) {
        console.log(error)
        throw new ApiError(500,error.message)
    }
}