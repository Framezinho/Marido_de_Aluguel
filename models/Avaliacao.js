const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Avaliacao = sequelize.define("Avaliacao", {
    cliente_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    prestador_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    nota: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    comentario: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: "avaliacoes",
    freezeTableName: true,
    timestamps: false
});

module.exports = Avaliacao;
