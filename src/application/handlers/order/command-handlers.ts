import { CreateOrderCommand } from "../../commands/order/create-order.command";
import { CancelOrderCommand } from "../../commands/order/cancel-order.command";
import { PrismaOrderRepository } from "../../../infrastructure/prismaOrderRepository";
import { Order } from "@prisma/client";

export class CommandHandlers {
  constructor(private repo: PrismaOrderRepository) {}

  async handleCreateOrder(command: CreateOrderCommand) {
    const order: Omit<Order, "id"> = {
      customerId: command.customerId,
      item: command.item,
      status: "PENDING",
      createdAt: new Date(),
    };

    await this.repo.save(order);
    return order;
  }

  async handleCancelOrder(command: CancelOrderCommand) {
    const order = await this.repo.findById(command.orderId);
    if (!order) throw new Error("Order not found");
    order.status = "CANCELLED";
    await this.repo.update(order);
    return order;
  }
}
