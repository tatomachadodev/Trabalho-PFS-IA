import cors from "cors";
import express from "express";

import { env } from "./config/env";
import { errorHandler } from "./middlewares/errorHandler";
import { notFoundHandler } from "./middlewares/notFoundHandler";
import { appointmentRoutes } from "./routes/appointmentRoutes";
import { authRoutes } from "./routes/authRoutes";
import { customerRoutes } from "./routes/customerRoutes";
import { employeeRoutes } from "./routes/employeeRoutes";
import { healthRoutes } from "./routes/healthRoutes";
import { productRoutes } from "./routes/productRoutes";
import { reportRoutes } from "./routes/reportRoutes";
import { stockMovementRoutes } from "./routes/stockMovementRoutes";

export const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL,
  }),
);
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/appointments", appointmentRoutes);
app.use("/customers", customerRoutes);
app.use("/employees", employeeRoutes);
app.use("/products", productRoutes);
app.use("/reports", reportRoutes);
app.use("/stock-movements", stockMovementRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
