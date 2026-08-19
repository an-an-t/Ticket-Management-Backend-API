import { pool } from "../../db/db.js";




const insertTicket = "INSERT INTO tickets (title, description, priority, created_by) VALUES (?, ?, ?, ?)";
const fetchAllTickets = `
    SELECT tickets.*, users.name AS creator_name, users.email AS creator_email 
    FROM tickets 
    JOIN users ON tickets.created_by = users.id 
    ORDER BY tickets.created_at DESC
`;
const fetchTicketsByUser = "SELECT * FROM tickets WHERE created_by = ? ORDER BY created_at DESC";
const fetchTicketById = "SELECT * FROM tickets WHERE id = ?";
const modifyTicket = `
    UPDATE tickets 
    SET 
        title = COALESCE(?, title),
        description = COALESCE(?, description),
        priority = COALESCE(?, priority),
        status = COALESCE(?, status)
    WHERE id = ?
`;
const removeTicket = "DELETE FROM tickets WHERE id = ?";

export const createTicket = async (ticketData) => {
    // ticketData should be an array: [title, description, priority, createdBy]
    const [info] = await pool.query(insertTicket, ticketData);
    return info;
};

export const getAllTickets = async () => {
    const [info] = await pool.query(fetchAllTickets);
    return info;
};

export const getTicketsByUser = async (userId) => {
    const [info] = await pool.query(fetchTicketsByUser, [userId]);
    return info;
};

export const getTicket = async (ticketId) => {
    const [info] = await pool.query(fetchTicketById, [ticketId]);
    return info[0]; // Returning info[0] directly since we only expect one ticket
};

export const updateTicket = async (updateData) => {
    // updateData should be an array: [title, description, priority, status, id]
    const [info] = await pool.query(modifyTicket, updateData);
    return info;
};

export const deleteTicket = async (ticketId) => {
    const [info] = await pool.query(removeTicket, [ticketId]);
    return info;
}

// Add this SQL string at the top with your others
const updateTicketAssignment = "UPDATE tickets SET assigned_to = ? WHERE id = ?";

// Add these to your exported functions

export const assignTicketToAgent = async (assignmentData) => {
    // assignmentData should be [agentId, ticketId]
    const [info] = await pool.query(updateTicketAssignment, assignmentData);
    return info;
};
