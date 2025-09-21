import { Router } from "express";
import { PrismaOrderRepository } from "../../infrastructure/prismaOrderRepository";
import { prisma } from "../../infrastructure/prismaClient";
import { CreateOrderCommand } from "../../application/commands/order/create-order.command";
import { CommandHandlers } from "../../application/handlers/order/command-handlers";
import { CancelOrderCommand } from "../../application/commands/order/cancel-order.command";
import { QueryHandlers } from "../../application/handlers/order/query-handlers";
import { GetOrdersQuery } from "../../application/queries/order/get-orders.handler";
import { CreateOrderDto } from "../dto/order/create-order.dto";
import { validateDto } from "../middlewares/validate-dto";

const repo = new PrismaOrderRepository(prisma);
const commandHandlers = new CommandHandlers(repo);
const queryHandlers = new QueryHandlers(repo);

const orderRoutes = Router();

orderRoutes.post("/", validateDto(CreateOrderDto), async (req, res) => {
  const { customerId, item } = req.body;
  try {
    const order = await commandHandlers.handleCreateOrder(
      new CreateOrderCommand(customerId, item)
    );
    res.status(201).json(order);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

orderRoutes.patch("/:id/cancel", async (req, res) => {
  try {
    const order = await commandHandlers.handleCancelOrder(
      new CancelOrderCommand(req.params.id)
    );
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

orderRoutes.get("/", async (_req, res) => {
  try {
    const orders = await queryHandlers.handleGetOrders(new GetOrdersQuery());
    res.json(orders);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default orderRoutes;
