import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/app.config.js";

export const generateToken = (user) => {
    const payload = {
        id: user.id,
        user: user.user,
        name: user.name
    };  
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
};