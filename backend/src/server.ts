import http from "http";
import { Server as SocketIOServer } from "socket.io";
import dotenv from "dotenv";
import app from "./app";
import { connectDB } from "./config/db";
import registerChatSocket from "./socket/chat.socket";

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = new SocketIOServer(server, {
	cors: {
		origin: "*",
		methods: ["GET", "POST"]
	}
});

registerChatSocket(io);

connectDB().then(() => {
	server.listen(PORT, () => {
		console.log(`Server running on port ${PORT}`);
	});
});
