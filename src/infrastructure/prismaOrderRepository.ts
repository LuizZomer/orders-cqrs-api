import { Order, PrismaClient } from "@prisma/client";

export class PrismaOrderRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async save(order: Omit<Order, "id">): Promise<void> {
    await this.prisma.order.create({ data: order });
  }

  async findAll(): Promise<Order[]> {
    return this.prisma.order.findMany();
  }

  async update(order: Order): Promise<void> {
    await this.prisma.order.update({ where: { id: order.id }, data: order });
  }

  async findById(id: string): Promise<Order | null> {
    return this.prisma.order.findUnique({ where: { id } });
  }
}
