const express = require("express");
const sequelize = require("./config/database");

require("./models/Cliente");
require("./models/Categoria");

const PORT = 3000
const HOSTNAME = "localhost"

const app = express();
app.use(express.json());

app.use("/prestadores", require("./routes/prestadores"));
app.use("/clientes", require("./routes/clientes"));
app.use("/categorias", require("./routes/categorias"));
app.use("/agendamentos", require("./routes/agendamentos"));
app.use("/avaliacoes", require("./routes/avaliacoes"));

sequelize.sync().then(() => {
    console.log("Banco sincronizado com sucesso");
}).catch((error) => {
    console.error("Erro ao sincronizar o banco:", error);
});

app.use((err, req, res, next) => {
    console.error("Erro de rota:", err);
    res.status(500).json({ error: "Erro interno do servidor" });
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
