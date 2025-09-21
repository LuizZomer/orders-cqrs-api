import { createApp } from "./app";
import { prisma } from "./infrastructure/prismaClient";

async function bootstrap() {
  try {
    await prisma.$connect();
    console.log("Prisma connected");

    const app = createApp();
    const port = process.env.PORT ?? 3333;
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Prisma connection failed", err);
    process.exit(1);
  }
}

bootstrap();
