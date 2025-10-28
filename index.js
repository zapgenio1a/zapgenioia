// index.js
import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// Rota raiz: só pra testar se o servidor está vivo
app.get("/", async (req, res) => {
  res.send("🚀 ZapgenioIA conectado com sucesso ao Prisma!");
});

// Exemplo de rota /users (vai tentar ler tabela User do banco)
app.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    console.error("Erro ao buscar usuários:", err);
    res.status(500).json({ error: "Falha ao buscar usuários" });
  }
});

// Sobe o servidor
app.listen(3000, () => {
  console.log("✅ Servidor ZapgenioIA rodando em http://localhost:3000");
});
