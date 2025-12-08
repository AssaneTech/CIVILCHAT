import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http"; // Required to create HTTP server
import { Server } from "socket.io"; // Socket.IO for real-time communication

import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// REST API routes
app.use("/api", userRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("🚀 Baolmax Chat API running...");
});

// Create HTTP server
const server = http.createServer(app);

// Attach Socket.IO to the server
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // Frontend URL
        methods: ["GET", "POST"],
    },

});

// Socket.IO events
io.on("connection", (socket) => {
    console.log("🔌 User connected:", socket.id);

    // Handle incoming messages
    socket.on("sendMessage", ({ senderId, receiverId, text }) => {
        console.log(`📩 Message from ${senderId} to ${receiverId}: ${text}`);

        // Emit message to the receiver
        io.to(receiverId).emit("receiveMessage", { senderId, text });
    });

    // Handle user disconnect
    socket.on("disconnect", () => {
        console.log("❌ User disconnected:", socket.id);
    });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});