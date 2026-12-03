const sequelize = require("./database");
module.exports = async function migrate() {
    const qi = sequelize.getQueryInterface();
    const cols = await qi.describeTable("agendamentos");
    if (!cols.status) {
        await sequelize.query("ALTER TABLE agendamentos ADD COLUMN status ENUM('pendente','concluido','cancelado') NOT NULL DEFAULT 'pendente'");
    } else {
        await sequelize.query("UPDATE agendamentos SET status = 'pendente' WHERE status IS NULL OR status = ''");
        const [rows] = await sequelize.query("SHOW COLUMNS FROM agendamentos LIKE 'status'");
        const type = rows[0].Type.toLowerCase();
        if (type !== "enum('pendente','concluido','cancelado')" || rows[0].Null !== 'NO' || rows[0].Default !== 'pendente') {
            const [unknown] = await sequelize.query("SELECT DISTINCT status FROM agendamentos WHERE status NOT IN ('pendente','concluido','cancelado')");
            if (unknown.length) throw new Error("Existem status antigos não reconhecidos; confira a tabela antes de migrar.");
            await sequelize.query("ALTER TABLE agendamentos MODIFY COLUMN status ENUM('pendente','concluido','cancelado') NOT NULL DEFAULT 'pendente'");
        }
    }
    console.log("Status dos agendamentos verificados.");
};
