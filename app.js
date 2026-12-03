const express = require("express");
const sequelize = require("./config/database");

require("./models/Cliente");
require("./models/Categoria");

const PORT = Number(process.env.PORT || 3000);
const path = require("node:path");

const app = express();
app.use(express.json());

app.use("/prestadores", require("./routes/prestadores"));
app.use("/clientes", require("./routes/clientes"));
app.use("/categorias", require("./routes/categorias"));
app.use("/agendamentos", require("./routes/agendamentos"));
app.use("/avaliacoes", require("./routes/avaliacoes"));

// O mesmo servidor também entrega o site, sem Live Server.
for (const resource of ["prestadores", "clientes", "categorias", "agendamentos", "avaliacoes"]) {
    app.use("/api/" + resource, require("./routes/" + resource));
}
const frontend = path.join(__dirname, "frontend");
app.use("/frontend", express.static(frontend));
app.use(express.static(frontend));

app.use((err, req, res, next) => {
    console.error("Erro de rota:", err);
    res.status(500).json({ error: "Erro interno do servidor" });
});

async function start() {
    await sequelize.authenticate();
    await sequelize.sync();
    await require("./config/migrate")();
    app.listen(PORT, "127.0.0.1", () => console.log(`API e site: http://127.0.0.1:${PORT}`));
}
start().catch(error => { console.error("Falha ao iniciar:", error.message); process.exitCode = 1; });
