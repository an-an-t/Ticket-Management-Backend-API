import {
    addCommentService,
    fetchCommentsService,
    editCommentService,
    removeCommentService
} from "./service.js";
import {ApiError} from "../../utils/ApiError.js"
import {success} from "../../utils/apiResponse.js"

export const addComment = async (req, res) => {
    try {
        const { ticketId } = req.params
        const { content } = req.body;
        const userId = req.user.id;
        const role = req.user.role
        const data ={ticketId,userId,content,role}

        const result = await addCommentService(data);
        if(result.error){return new ApiError(400,result.error)}
        
        return success(res, result.statusCode, result.message);
    } catch (error) {
        throw new ApiError(500,error.message);
    }
};

export const fetchTicketComments = async (req, res) => {
    try {
        const { ticketId } = req.params
        const userId = req.user.id
        const role = req.user.role
        const data = { ticketId, userId,role}

        const result = await fetchCommentsService(data);
        if(result.error){return new ApiError(400,result.error)}
        
        return success(res, result.statusCode, result.message, result.data);
    } catch (error) {
        throw new ApiError(500,error.message);
    }
};

export const editComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;
        const userId = req.user.id;
        const data = { id, userId, content }
        const result = await editCommentService(data);
        if(result.error){return new ApiError(400,result.error)}
        return success(res, result.statusCode, result.message);
    } catch (error) {
        throw new ApiError(500,error.message);
    }
};

export const removeComment = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id;
        const role = req.user.role;
        const data = { id, userId,role}
        const result = await removeCommentService(data);
        if(result.error){return new ApiError(400,result.error)}
        return success(res, result.statusCode, result.message);
    } catch (error) {
        throw new ApiError(500,error.message);
    }
};