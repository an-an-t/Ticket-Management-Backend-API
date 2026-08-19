import {pool} from '../../db/db.js';

const insertComment = "INSERT INTO comments (ticket_id, user_id, content) VALUES (?, ?, ?)";

const fetchCommentsByTicket = `
    SELECT comments.*, users.name AS author_name, users.role AS author_role 
    FROM comments 
    JOIN users ON comments.user_id = users.id 
    WHERE ticket_id = ? 
    ORDER BY comments.created_at ASC
`;

const fetchCommentById = "SELECT * FROM comments WHERE id = ?";

const modifyComment = "UPDATE comments SET content = ? WHERE id = ?";

const removeComment = "DELETE FROM comments WHERE id = ?";



export const createComment = async (commentData) => {
    // commentData = [ticketId, userId, content]
    const [info] = await pool.query(insertComment, commentData);
    return info;
};

export const getCommentsByTicketId = async (ticketId) => {
    const [info] = await pool.query(fetchCommentsByTicket, [ticketId]);
    return info;
};

export const getSingleComment = async (commentId) => {
    const [info] = await pool.query(fetchCommentById, [commentId]);
    return info[0];
};

export const updateComment = async (updateData) => {
    // updateData = [content, commentId]
    const [info] = await pool.query(modifyComment, updateData);
    return info;
};

export const deleteComment = async (commentId) => {
    const [info] = await pool.query(removeComment, [commentId]);
    return info;
};
