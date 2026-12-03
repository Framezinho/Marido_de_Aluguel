const Prestador = require("../models/Prestador");
const Categoria = require("../models/Categoria");
const sequelize = require("../config/database");
Prestador.belongsToMany(Categoria, {through: sequelize.define("PrestadorCategoria", {prestador_id: {type: require("sequelize").DataTypes.INTEGER, primaryKey: true}, categoria_id: {type: require("sequelize").DataTypes.INTEGER, primaryKey: true}}, {tableName: "prestador_categoria", timestamps: false}), foreignKey: "prestador_id", otherKey: "categoria_id", as: "categorias", timestamps: false});
const include = [{model: Categoria, as: "categorias", through: {attributes: []}}];

exports.listar = async (req, res) => {
    try {
        const lista = await Prestador.findAll({include});
        res.json(lista);
    } catch (error) {
        console.error("Erro ao listar prestadores:", error);
        res.status(500).json({ error: "Erro ao listar prestadores", details: error.message });
    }
};

exports.cadastrar = async (req, res) => {
    try {
        const novo = await sequelize.transaction(async transaction => {
            const p = await Prestador.create(req.body, {transaction});
            if (Array.isArray(req.body.categorias)) await p.setCategorias(req.body.categorias, {transaction});
            return p.reload({include, transaction});
        });
        res.status(201).json(novo);
    } catch (error) {
        console.error("Erro ao cadastrar prestador:", error);
        res.status(500).json({ error: "Erro ao cadastrar prestador", details: error.message });
    }
};

exports.buscarCidade = async (req, res) => {
    try {
        const cidade = req.params.cidade;
        const lista = await Prestador.findAll({
            where: {
                cidade: cidade
            }, include
        });
        res.json(lista);
    } catch (error) {
        console.error("Erro ao buscar prestadores por cidade:", error);
        res.status(500).json({ error: "Erro ao buscar prestadores por cidade", details: error.message });
    }
};

exports.buscarPorId = async (req, res) => {
    try {
        const id = req.params.id;
        const prestador = await Prestador.findByPk(id, {include});
        if (!prestador) return res.status(404).json({ error: "Prestador não encontrado" });
        res.json(prestador);
    } catch (error) {
        console.error("Erro ao buscar prestador:", error);
        res.status(500).json({ error: "Erro ao buscar prestador", details: error.message });
    }
};

exports.atualizar = async (req, res) => {
    try {
        const id = req.params.id;
        const prestador = await Prestador.findByPk(id);
        if (!prestador) return res.status(404).json({ error: "Prestador não encontrado" });
        await sequelize.transaction(async transaction => {
            await prestador.update(req.body, {transaction});
            if (Array.isArray(req.body.categorias)) await prestador.setCategorias(req.body.categorias, {transaction});
        });
        await prestador.reload({include});
        res.json(prestador);
    } catch (error) {
        console.error("Erro ao atualizar prestador:", error);
        res.status(500).json({ error: "Erro ao atualizar prestador", details: error.message });
    }
};

exports.deletar = async (req, res) => {
    try {
        const id = req.params.id;
        const prestador = await Prestador.findByPk(id);
        if (!prestador) return res.status(404).json({ error: "Prestador não encontrado" });
        await prestador.destroy();
        res.status(204).end();
    } catch (error) {
        console.error("Erro ao deletar prestador:", error);
        if (error.name === "SequelizeForeignKeyConstraintError") {
            return res.status(409).json({
                error: "Não é possível deletar este prestador",
                details: "Existem agendamentos ou avaliações vinculados a este prestador"
            });
        }
        res.status(500).json({ error: "Erro ao deletar prestador", details: error.message });
    }
};
