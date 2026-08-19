import express from 'express';
import { addComment, fetchTicketComments, editComment, removeComment } from './controller.js';
import { localLim } from "../../middleWare/rateLimit.js";
import { authVerefey } from "../../middleWare/auth.vrfy.js";
import { authRole } from "../../middleWare/auth.role.midd.js";

const router = express.Router();

// Routes related to a specific ticket's comments
router.post('/ticket/:ticketId',localLim,authVerefey, addComment);
router.get('/ticket/:ticketId',localLim,authVerefey,fetchTicketComments);

// Routes related to modifying a specific comment directly
router.put('/:id',localLim,authVerefey,editComment);
router.delete('/:id',localLim,authVerefey, authRole('Admin'), removeComment);

export default router;