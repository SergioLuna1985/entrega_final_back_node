import userServices from "../services/users.services.js";

export const getAllUsers = async (req, res) => {

    try {
        const users = await userServices.getAllUsers(); 
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }   
}

export const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await userServices.getUserById(id);
        if (user) {
            res.status(200).json(user); 
        } else {
            res.status(404).json({ error: "User not found" });
        }   
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const createUser = async (req, res) => {
    const newUser = req.body;

    const json_example = {

        "user": "usuario que desea crear",
        "email": "email@email.com",
        "name": "nombre",
        "password": "contraseña"

    }

    if (!newUser?.name || !newUser?.email || !newUser?.user || !newUser?.password) {
        return res.status(400).json({ error: "Faltan campos requeridos: name, user, email, password", ejemplo_de_json_a_enviar: json_example });
    }

    if (newUser.name?.length < 3) {
        return res.status(400).json({ error: "El nombre debe tener al menos 4 caracteres" });
    }

    if (newUser.user?.length < 4) {
        return res.status(400).json({ error: "El usuario debe tener al menos 6 caracteres" });
    }


    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const result = regex.test(String(newUser.email).trim());

    if (!result) {
        return res.status(400).json({ error: "El email debe ser un tipo de email válido" });
    }

    if (!newUser?.role) {
        newUser.role = "user";
    }

    const is_name = await userServices.getUserByName(newUser.name);
 
    if (!is_name?.length == 0) {
        return res.status(400).json({ message: "El nombre ya está en uso" });
    }

    const is_user = await userServices.getUserByUsername(newUser.user);
 
    if (!is_user?.length == 0) {
        return res.status(400).json({ message: "El nombre de usuario ya está en uso" });
    }

    const is_email = await userServices.getUserByEmail(newUser.email);
 
    if (!is_email?.length == 0) {
        return res.status(400).json({ message: "El eamil ya está en uso" });
    }

    try {
        const createdUser = await userServices.createUser(newUser);
        res.status(201).json(createdUser);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}   

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const updatedUser = req.body;   

    const json_example = {

        "user": "usuario",
        "email": "email@email.com",
        "name": "nombre",
        "password": "contraseña"

    }

    if (!updatedUser?.name || !updatedUser?.email || !updatedUser?.user || !updatedUser?.password) {
        return res.status(400).json({ error: "Faltan campos requeridos: name, user, email, password", ejemplo_de_json_a_enviar: json_example });
    }

    if (updatedUser.name?.length < 3) {
        return res.status(400).json({ error: "El nombre debe tener al menos 4 caracteres" });
    }

    if (updatedUser.user?.length < 4) {
        return res.status(400).json({ error: "El usuario debe tener al menos 6 caracteres" });
    }


    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const result = regex.test(String(updatedUser.email).trim());

    if (!result) {
        return res.status(400).json({ error: "El email debe ser un tipo de email válido" });
    }

    const hash = await bcrypt.hash(passwordPlano, saltRounds);

    try {
        const updated = await userServices.updateUser(parseInt(id), updatedUser);
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }   
}

export const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const deleted = await userServices.deleteUser(parseInt(id));
        res.status(200).json(deleted);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}
