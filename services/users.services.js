import bcrypt from "bcrypt";
import * as userModel from "../models/users.model.js";
import { SALT_ROUNDS } from "../config/app.config.js";

const getAllUsers = async () => {
    return await userModel.getAllUsers();
}

const getUserById = async (id) => {
    return await userModel.getUsertById(id);
}

const getUserByUsername = async (userName) => {

    const users = await userModel.getAllUsers();
    const user = users.filter((user) => user.user == userName) 
    return user[0];
};

const getUserByEmail = async (email) => {

    const users = await userModel.getAllUsers();
    const user = users.filter((user) => user.email == email) 
    return user;
};

const getUserByName = async (name) => {
    const users = await userModel.getAllUsers();
    const user = users.filter(user => {
        return user.name == name
    }) 
    return user;
};

const createUser = async (userData) => {

    const { password } = userData;

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    return await userModel.createUser({ ...userData, password: hashedPassword });
};

export default { getAllUsers, getUserByUsername, getUserByEmail, getUserByName, createUser, getUserById };