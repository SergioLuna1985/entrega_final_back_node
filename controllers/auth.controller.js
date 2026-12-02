import userServices from "../services/users.services.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/token-generator.js";

export const login = async (req, res) => {


    if (!req.body || !req.body.user || !req.body.password) {

        const json_example = {
            "user": "Tu usuario",
            "password": "Tu contraseña"
        }
        return res.status(400).json({ message: "Faltan datos obligatorios", json_example: json_example });
    }

    const { user, password } = req.body;

    const userData = await userServices.getUserByUsername(user);

    if (!userData) {
        return res.status(401).json({ message: "Credenciales inválidas" });
    }


    const isMatch = await bcrypt.compare(password, userData.password);
    if (!isMatch) {
        return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const token = generateToken(userData);

    res.status(200).json({ message: "Inicio de sesión exitoso", token });
   
}

