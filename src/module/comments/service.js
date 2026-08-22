import { createComment,
    getCommentsByTicketId,
    getSingleComment,
    updateComment,
    deleteComment
 } from "./query.js";
 import { ApiError } from "../../utils/ApiError.js";


 export const addCommentService = async (data) => {
    try {
        if (!data.content) {
            return new ApiError(400,"Content is required");
        }

        // 1. Verify ticket exists and user has access to it
        const ticket = await getTicket(data.ticketId);
        if (!ticket) return new ApiError(404,"Ticket not found");
        
        if (data.role === 'Customer' && ticket.created_by !== data.userId) {
            return new ApiError(403,"Access denied. You cannot comment on this ticket.");
        }
        const result = await createComment(data.ticketId,data.userId,data.content,data.role);
        if(!result){return new ApiError(400,"Failed to add comment")}
        return {statusCode:200,message:"Comment added successfully",insertId: result.insertId};
    } catch (error) {
        throw error
    }
};

export const fetchCommentsService = async (data) => {
    try {
        const ticket = await getTicket(data.ticketId);
        if (!ticket) return new ApiError(404,"Ticket not found");
        
        if (data.role === 'Customer' && ticket.created_by !== data.userId) {
            return new ApiError(403,"Access denied. You cannot comment on this ticket.");
        }
        const result = await getCommentsByTicketId(data.ticketId);
        if(!result){return new ApiError(400,"Failed to fetch comments")}
        return {statusCode:200,message:"Comments fetched successfully",data:result};
    } catch (error) {
        throw error;
    }
};

export const editCommentService = async (data) => {
    try {
        const comment = await getSingleComment(data.id);
        if (!comment) return new ApiError(404,"Comment not found");
        
        if (comment.user_id !== data.userId) {
            return new ApiError(403,"Access denied. You can only edit your own comments.");
        }
        const result = await updateComment([data.content, data.id]);
        if(!result){return new ApiError(400,"Failed to update comment")}
        return {statusCode:200,message: 'Comment updated successfully'};
    } catch (error) {
        throw error;
    }
};

export const removeCommentService = async (data) => {
    try {
        const comment = await getSingleComment(data.id);
        if (!comment) return new ApiError(404,"Comment not found");
        
        if (comment.user_id !== data.userId && data.role !== 'Admin') {
            return new ApiError(403,"Access denied. You cannot delete this comment.");
        }
        const result = await deleteComment(data.id);
        if(!result){return new ApiError(400,"Failed to delete comment")}
        return {statusCode:200,message: 'Comment deleted successfully'};
    } catch (error) {
        throw error;
    }
};
