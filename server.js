import express from "express";
import dotenv from "dotenv";
import bruxosRoutes from "./src/routes/routesBruxos.js";

const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3001;

app.get("/", (req, res) => {
  res.send("🚀 Servidor funcionando...");
});

app.use("/bruxos", bruxosRoutes);

app.listen(serverPort, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${serverPort} 🚀`);
});