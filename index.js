import express from "express";
import cors from "cors";
import productsRouter from "./routers/products.routes.js";
import userRouter from "./routers/user.routes.js";
import authRouter from "./routers/auth.routes.js";
import cookieParser from "cookie-parser";
import { PORT } from "./config/app.config.js";
import { authenticate } from "./middleware/authentication.middleware.js";

const app = express();

app.use(cors());
app.use(cookieParser());
app.use(express.json());


app.use("/auth", authRouter);
app.use(authenticate);
app.use("/api", productsRouter);
app.use("/user", userRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
})


