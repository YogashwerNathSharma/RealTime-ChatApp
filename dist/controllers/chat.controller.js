"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMessage = exports.getAllMessages = void 0;
const Message_1 = __importDefault(require("../models/Message"));
// Get all messages
const getAllMessages = async (req, res) => {
    try {
        const messages = await Message_1.default.find().sort({ createdAt: 1 });
        res.status(200).json(messages);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch messages", error });
    }
};
exports.getAllMessages = getAllMessages;
// Send a new message
const sendMessage = async (req, res) => {
    try {
        const { sender, content } = req.body;
        const message = new Message_1.default({ sender, content });
        await message.save();
        res.status(201).json(message);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to send message", error });
    }
};
exports.sendMessage = sendMessage;
