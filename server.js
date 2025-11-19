const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

let ultimoRegistro = null;

app.post("/api/registro", (req, res) => {
  const dados = req.body;

  if (
    typeof dados.temperatura === "undefined" ||
    typeof dados.ar === "undefined"
  ) {
    return res.status(400).json({
      mensagem: "JSON inválido. Envie 'temperatura' e 'ar'.",
    });
  }

  ultimoRegistro = {
    temperatura: Number(dados.temperatura),
    ar: Boolean(dados.ar),
    recebidoEm: new Date().toISOString()
  };

  return res.status(201).json({
    mensagem: "Dados recebidos",
    ultimoRegistro
  });
});

app.get("/api/ultimo", (req, res) => {
  if (!ultimoRegistro) {
    return res.json({ mensagem: "Nenhum registro disponível ainda, envie um POST." });
  }

  return res.json(ultimoRegistro);
});

app.get("/", (req, res) => {
  res.send("API IoT funcionando.");
});

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
