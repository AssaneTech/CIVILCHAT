import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({ message: "Token requis" });
    }

    const token = header.replace("Bearer ", "");

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // add user id
        next();
    } catch {
        return res.status(401).json({ message: "Token invalide" });
    }
};