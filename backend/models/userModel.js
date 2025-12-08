import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[a-zA-Z0-9._%+-]+@baolmax\.com$/]
    },
    passwordHash: { type: String, required: true, select: false },
    avatar: { type: String, default: "/uploads/avatars/default.png" },
    role: { type: String, enum: ["user", "admin"], default: "user" },

    // 🔥 ADD THESE
    resetToken: { type: String },
    resetTokenExpire: { type: Date },

    online: { type: Boolean, default: false },
    lastSeen: { type: Date, default: Date.now },
}, { timestamps: true });

userSchema.virtual("fullName").get(function() {
    return `${this.firstName} ${this.lastName}`;
});


export const User = mongoose.model("User", userSchema);
export default User;