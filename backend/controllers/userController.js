import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();


// ================= GET ALL USERS ================= //
export const getUsers = async(req, res) => {
    try {
        const users = await User.find({}).select("-passwordHash");
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: "Database error" });
    }
};

// ================= GET USERS COUNT ================= //
export const getUsersNumber = async(req, res) => {
    try {
        const usersNumber = await User.countDocuments();
        res.json({ usersNumber });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// ================= REGISTER ================= //
export const registerUser = async(req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        // Domain restriction
        if (!email.endsWith("@baolmax.com")) {
            return res.status(400).json({ message: "Email must be @baolmax.com" });
        }

        // Check if exists
        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            firstName,
            lastName,
            email,
            passwordHash,
        });

        return res.status(201).json({
            message: "User created successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        console.error("❌ Register error:", err);
        return res.status(500).json({ message: "Server error" });
    }
};

// ================= LOGIN ================= //
export const loginUser = async(req, res) => {
    try {
        const { email, password } = req.body;

        // Find user + password
        const user = await User.findOne({ email }).select("+passwordHash");
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Compare password
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Create JWT
        const token = jwt.sign({ id: user._id, role: user.role },
            process.env.JWT_SECRET, { expiresIn: "7d" }
        );

        return res.json({
            message: "Login success",
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        console.error("❌ Login error:", err);
        return res.status(500).json({ message: "Server error" });
    }
};

// ================= FORGOT PASSWORD ================= //
export const forgotPassword = async(req, res) => {
    try {
        const { email } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "No user found for this email" });
        }

        // Generate token
        const resetToken = crypto.randomBytes(20).toString("hex");
        const expireDate = Date.now() + 1000 * 60 * 15; // 15 min

        // Save to DB
        user.resetToken = resetToken;
        user.resetTokenExpire = expireDate;
        await user.save();

        // In real app -> send email
        return res.json({
            message: "Reset link generated",
            resetToken,
        });
    } catch (err) {
        console.error("❌ Forgot error:", err);
        return res.status(500).json({ message: "Server error" });
    }
};

// ================= RESET PASSWORD ================= //
export const resetPassword = async(req, res) => {
    try {
        const { password } = req.body;
        const { token } = req.params;

        // Find user by token
        const user = await User.findOne({
            resetToken: token,
            resetTokenExpire: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({ message: "Invalid or expired token" });
        }

        // Hash and update
        user.passwordHash = await bcrypt.hash(password, 10);
        user.resetToken = undefined;
        user.resetTokenExpire = undefined;

        await user.save();

        return res.json({ message: "Password reset successfully" });
    } catch (err) {
        console.error("❌ Reset error:", err);
        return res.status(500).json({ message: "Server error" });
    }
};