"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const chat_controller_1 = require("../controllers/chat.controller");
const router = (0, express_1.Router)();
// GET /api/chat/messages
router.get("/messages", chat_controller_1.getAllMessages);
// POST /api/chat/messages
router.post("/messages", chat_controller_1.sendMessage);
exports.default = router;
