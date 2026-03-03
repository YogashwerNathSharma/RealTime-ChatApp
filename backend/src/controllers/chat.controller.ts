import { Request, Response } from "express";
import Message from "../models/Message";

// Get all messages
export const getAllMessages = async (req: Request, res: Response) => {
    try {
        const messages = await Message.find().sort({ createdAt: 1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch messages", error });
    }
};

// Send a new message
export const sendMessage = async (req: Request, res: Response) => {
    try {
        const { sender, content } = req.body;
        const message = new Message({ sender, content });
        await message.save();
        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: "Failed to send message", error });
    }
};
