const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Agendamento = sequelize.define("Agendamento", {
    cliente_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    prestador_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    endereco: {
        type: DataTypes.STRING,
        allowNull: false
    },
    data_hora: {
        type: DataTypes.DATE,
        allowNull: false
    },
    modalidade: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM("pendente", "concluido", "cancelado"),
        allowNull: false,
        defaultValue: "pendente"
    },
    valor: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
}, {
    tableName: "agendamentos",
    freezeTableName: true,
    timestamps: false
});

module.exports = Agendamento;
