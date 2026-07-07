const Cliente = require("../models/Cliente");

exports.listar = async (req, res) => {
    try {
        const clientes = await Cliente.findAll();
        res.json(clientes);
    } catch (error) {
        console.error("Erro ao listar clientes:", error);
        res.status(500).json({ error: "Erro ao listar clientes", details: error.message });
    }
};

exports.cadastrar = async (req, res) => {
    try {
        const cliente = await Cliente.create(req.body);
        res.status(201).json(cliente);
    } catch (error) {
        console.error("Erro ao cadastrar cliente:", error);
        res.status(500).json({ error: "Erro ao cadastrar cliente", details: error.message });
    }
};

exports.buscarPorId = async (req, res) => {
    try {
        const cliente = await Cliente.findByPk(req.params.id);
        if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
        res.json(cliente);
    } catch (error) {
        console.error("Erro ao buscar cliente:", error);
        res.status(500).json({ error: "Erro ao buscar cliente", details: error.message });
    }
};

exports.atualizar = async (req, res) => {
    try {
        const cliente = await Cliente.findByPk(req.params.id);
        if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
        await cliente.update(req.body);
        res.json(cliente);
    } catch (error) {
        console.error("Erro ao atualizar cliente:", error);
        res.status(500).json({ error: "Erro ao atualizar cliente", details: error.message });
    }
};

exports.deletar = async (req, res) => {
    try {
        const cliente = await Cliente.findByPk(req.params.id);
        if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
        await cliente.destroy();
        res.status(204).end();
    } catch (error) {
        console.error("Erro ao deletar cliente:", error);
        res.status(500).json({ error: "Erro ao deletar cliente", details: error.message });
    }
};
