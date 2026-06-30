const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Prestador = sequelize.define("Prestador", {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cidade: {
        type: DataTypes.STRING,
        allowNull: false
    },
    preco_hora: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    avaliacao: {
        type: DataTypes.FLOAT,
        defaultValue: 5
    },
    disponivel: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: "prestadores",
    freezeTableName: true,
    timestamps: false
});

module.exports = Prestador;
