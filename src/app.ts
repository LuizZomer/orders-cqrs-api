import "reflect-metadata";
import express from "express";
import orderRoutes from "./http/routes/order.routes";

export function createApp() {
  const app = express();
  app.use(express.json());

  app.use("/api/order", orderRoutes);

  return app;
}
