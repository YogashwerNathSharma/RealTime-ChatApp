import { Server, Socket } from "socket.io";
import Message from "../models/Message";

export default function registerChatSocket(io: Server) {
	io.on("connection", (socket: Socket) => {
		console.log("A user connected: " + socket.id);

		// Send all messages to the newly connected client
		Message.find().sort({ createdAt: 1 }).then(messages => {
			socket.emit("chatHistory", messages);
		});

		// Listen for new messages
		socket.on("sendMessage", async (data) => {
			const { sender, content } = data;
			const message = new Message({ sender, content });
			await message.save();
			io.emit("newMessage", message);
		});

		socket.on("disconnect", () => {
			console.log("User disconnected: " + socket.id);
		});
	});
}
