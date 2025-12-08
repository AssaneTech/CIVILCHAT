import express from "express";
import {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
    getUsers,
    getUsersNumber, // 👈 importer la nouvelle fonction
} from "../controllers/userController.js";

const router = express.Router();

// GET ALL USERS
router.get("/users", getUsers);
router.get("/users-number", getUsersNumber); // GET USERS COUNT

// AUTH
router.post("/register", registerUser);
router.post("/login", loginUser);

// RESET
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export default router;