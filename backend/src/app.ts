import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chat.routes";
import errorMiddleware from "./middleware/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/chat", chatRoutes);

// Error middleware
app.use(errorMiddleware);

export default app;
