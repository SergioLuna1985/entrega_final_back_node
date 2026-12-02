import dotenv from "dotenv";
dotenv.config();

const { ENVIRONMENT } = process.env;

export const { 
    PORT = 5000,
    SALT_ROUNDS = ENVIRONMENT === "production" ? 5 : 10,
    JWT_SECRET = "missing your JWT secret environment variable",
} = process.env;