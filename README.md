# 🛒 E-commerce CQRS API

Este é um **projeto de exemplo** de um sistema de pedidos de e-commerce, construído com **Express + TypeScript + Prisma**, seguindo o padrão **CQRS (Command Query Responsibility Segregation)**.

O objetivo é demonstrar conceitos de **arquitetura limpa**, **DTOs validados**, **handlers para comandos e queries**, e persistência com **Prisma ORM**.

---

## 🚀 Tecnologias utilizadas

- Node.js + TypeScript
- Express.js
- Prisma ORM (SQLite por padrão)
- class-validator + class-transformer (validação de DTOs)

---

## 🏗 Arquitetura do projeto

```
src/
├─ application/                   # Lógica de aplicação / camada de CQRS
│  ├─ commands/                   # Comandos que alteram o estado do sistema
│  │  └─ order/                   # Comandos específicos de pedidos
│  │     ├─ create-order.command.ts   # Comando para criar um pedido
│  │     └─ cancel-order.command.ts   # Comando para cancelar um pedido
│  ├─ handlers/                   # Handlers que processam comandos e queries
│  │  └─ order/
│  │     ├─ command-handlers.ts      # Executa a lógica de todos os comandos de pedidos
│  │     └─ query-handlers.ts        # Executa a lógica de queries relacionadas a pedidos
│  └─ queries/                    # Queries para consultar dados
│     └─ order/
│        └─ get-orders.handler.ts    # Query handler para obter lista de pedidos
│
├─ http/                          # Camada de transporte / interface HTTP
│  ├─ dto/                        # Data Transfer Objects, validados por class-validator
│  │  └─ order/                   # DTOs de pedidos
│  ├─ middlewares/                # Middlewares Express (ex: validação de dto)
│  └─ routes/                     # Rotas Express
│     └─ order.routes.ts          # Rotas relacionadas a pedidos
│
├─ infrastructure/                # Camada de persistência / integração externa
│  ├─ prismaClient.ts             # Instância do Prisma Client
│  └─ prismaOrderRepository.ts    # Repositório de pedidos usando Prisma
│
├─ app.ts                         # Configuração geral do Express (middlewares, rotas)
└─ server.ts                      # Inicialização do servidor
```

---

## 🔑 Funcionalidades

- Criar pedidos (com validação de DTO)
- Cancelar pedidos (atualiza status no banco)
- Listar todos os pedidos
- Persistência com Prisma ORM

---

## ▶️ Como rodar

1. Instalar dependências:

```bash
npm install
```

2. Rodar migração do Prisma:

```bash
npx prisma migrate dev --name init
```

3. Rodar o projeto:

```bash
npm run dev
```

O servidor ficará disponível em `http://localhost:3333`.

---

## 🧑‍💻 Estrutura CQRS

- **Command** → representa ações que alteram estado
- **Query** → representa consultas de dados
- **Handler** → executa lógica específica de cada command/query

---

## 📌 Autor

Desenvolvido por **Luiz Felipe Silveira Zomer**
🔗 [GitHub](https://github.com/LuizZomer)
