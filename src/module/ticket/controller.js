
import {
    createTicketService,
    byUserTktService,
    fetchTicketByIdService,
    updateTicketService,
    deleteTicketService,
    assignTicketToAgentService,
    allTicketsService,
    bookingService,
    updateTicketInfoService
} from "./service.js";
import { ApiError } from "../../utils/ApiError.js";
import {success} from "../../utils/apiResponse.js"


export const createNewTicket = async (req, res) => {
    try {
        const { title, description, priority } = req.body;
        const createdBy = req.user.id;
        const data = { title, description, priority, createdBy }
        const result = await createTicketService(data);
        if (!result) { return new ApiError(result.statusCode,result.message)}
        return success(res, result.statusCode, result.message, { id: result.insertId });
    } catch (error) {throw new ApiError(500,error.message);}
};

export const allTickets = async(req, res)=>{
    try{
    const role = req.user.role
    const userId = req.user.id
    const data = {role,userId}
    const result = await allTicketsService(data)
    if(!result){return new ApiError(result.statusCode,result.message)}
    return success(res, result.statusCode, result.message, result);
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
        if (!result) {return new ApiError(result.statusCode,result.message)}
        return success(res, result.statusCode, result.message, result);
    } catch (error) {throw new ApiError(500,error.message);}
}

export const fetchSingleTicket = async(req,res)=>{
    try {
        const role = req.user.role
        const userId = req.user.id
        const ticketId = req.params.id
         const data = {ticketId,role,userId}

        const result = await fetchTicketByIdService(data)
        if(!result){return new ApiError(result.statusCode,result.message)}
       return success(res, result.statusCode, result.message, result);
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
        if(!row){return new ApiError(row.statusCode,row.message)}
    return success(res, row.statusCode, row.message, row);
    } catch (error) {throw new ApiError(500,error.message);}
}

export const deleteTikt = async(req,res) =>{
  try{
    const ticketId = req.params.id
    const data = {ticketId}

    const rows= await deleteTicketService(data)
    if(!rows){return new ApiError(rows.statusCode,rows.message)}
    return success(res, rows.statusCode, rows.message);
  }catch(error){throw new ApiError(500,error.message);}
}



export const assignAgent = async (req, res) => {
    try {
        const ticketId = req.params.id;
        const { agentId } = req.body;

        const data ={ticketId,agentId}
        const result = await assignTicketToAgentService(data)
        if(result.status==404){return new ApiError(result.statusCode,result.message)}
        return success(res, result.statusCode, result.message, result);

    } catch (error) {throw new ApiError(500,error.message);}
};


// v1 users

export const newTicketByUsers = async (req, res) => {
    try {
        // 1. Extract the new fields from the request body
        const { title, description,fromLocation, toLocation, departureDate, priority } = req.body;
        const createdBy = req.user.id;
        const data = {title,description,fromLocation, toLocation, departureDate, priority,createdBy}


        const result = await bookingService(data);

        if(!result){
            return new ApiError(result.statusCode,result.message)
        }
        return success(res, result.statusCode, result.message, result);
    } catch (error) {
        throw new ApiError(500,error.message);
    }
};

export const updateTicketInfo = async (req,res)=>{
    try {
        const { id } = req.params;
        const { title, description, priority, status, fromLocation, toLocation, departureDate } = req.body;
        const data = {title, description, priority, status, fromLocation, toLocation, departureDate,id}

        const result = await updateTicketInfoService(data)
        if(!result){return new ApiError(result.statusCode,result.message)}
    return success(res, result.statusCode, result.message, result);
    } catch (error) {
        console.log(error)
        throw new ApiError(500,error.message)
    }
}
