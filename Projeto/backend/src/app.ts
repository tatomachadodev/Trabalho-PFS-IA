import cors from "cors";
import express from "express";
import { routes } from "./routes";
import { errorMiddleware } from "./middlewares/errorMiddleware";

export const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);
app.use(express.json());
app.use(routes);
app.use(errorMiddleware);

