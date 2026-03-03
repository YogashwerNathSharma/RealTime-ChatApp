"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = registerChatSocket;
const Message_1 = __importDefault(require("../models/Message"));
function registerChatSocket(io) {
    io.on("connection", (socket) => {
        console.log("A user connected: " + socket.id);
        // Send all messages to the newly connected client
        Message_1.default.find().sort({ createdAt: 1 }).then(messages => {
            socket.emit("chatHistory", messages);
        });
        // Listen for new messages
        socket.on("sendMessage", async (data) => {
            const { sender, content } = data;
            const message = new Message_1.default({ sender, content });
            await message.save();
            io.emit("newMessage", message);
        });
        socket.on("disconnect", () => {
            console.log("User disconnected: " + socket.id);
        });
    });
}
