import { PrismaOrderRepository } from "../../../infrastructure/prismaOrderRepository";
import { GetOrdersQuery } from "../../queries/order/get-orders.handler";

export class QueryHandlers {
  constructor(private repo: PrismaOrderRepository) {}

  handleGetOrders(query: GetOrdersQuery) {
    return this.repo.findAll();
  }
}
