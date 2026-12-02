import dotenv from "dotenv";
dotenv.config();

export const{
    FIRE_BASE_API_KEY="missing your fire base api key environment variable", 
    FIRE_BASE_AUTH_DOMAIN="missing your fire base authdomain environment variable",
    FIRE_BASE_PROJECT_ID="missing your fire base project id environment variable",
    FIRE_BASE_STORAGE_BUCKET="missing your fire base storage bucket environment variable",
    FIRE_BASE_MESSAGING_SENDER_ID="missing your fire base messaging sender id environment variable",
    FIRE_BASE_APP_ID="missing your fire base app id environment variable",
} = process.env;