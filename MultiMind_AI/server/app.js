import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import errorMiddleware from "./src/middleware/error.middleware.js";
import aiRoutes from "./src/routes/ai.routes.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/ai", aiRoutes);

app.use(errorMiddleware);

export default app;