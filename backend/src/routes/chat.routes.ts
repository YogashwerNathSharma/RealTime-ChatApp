import { Router } from "express";
import { getAllMessages, sendMessage } from "../controllers/chat.controller";

const router = Router();

// GET /api/chat/messages
router.get("/messages", getAllMessages);

// POST /api/chat/messages
router.post("/messages", sendMessage);

export default router;
