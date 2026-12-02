import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/app.config.js";


export const authenticate = async (req, res, next) => {

    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, JWT_SECRET, (err) => {
        if (err) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        next();
    });
   
};
