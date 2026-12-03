const Prestador = require("../models/Prestador");
const Agendamento = require("../models/Agendamento");

exports.agendar = async (req, res) => {
    try {
        const { cliente_id, prestador_id, endereco, data_hora, modalidade } = req.body;

        if (!cliente_id || !prestador_id || !endereco || !data_hora || !modalidade) {
            return res.status(400).json({ error: "Todos os campos do agendamento são obrigatórios" });
        }

        const prestador = await Prestador.findByPk(prestador_id);

        if (!prestador) {
            return res.status(404).json({ error: "Prestador não encontrado" });
        }

        if (!["imediato", "agendado"].includes(modalidade) || !Number.isFinite(new Date(data_hora).getTime())) {
            return res.status(400).json({ error: "Modalidade ou data inválida" });
        }
        if (modalidade === "imediato" && !prestador.disponivel) return res.status(409).json({error: "Prestador ocupado"});
        let valor = Number(prestador.preco_hora);

        if (modalidade === "imediato") {
            valor = valor * 1.20;
        }

        const agendamento = await Agendamento.create({
            cliente_id,
            prestador_id,
            endereco,
            data_hora,
            modalidade,
            valor: Math.round(valor * 100) / 100,
            status: "pendente"
        });

        res.status(201).json(agendamento);
    } catch (error) {
        console.error("Erro ao criar agendamento:", error);
        res.status(500).json({ error: "Erro ao criar agendamento", details: error.message });
    }
};

exports.listar = async (req, res) => {
    try {
        const agendamentos = await Agendamento.findAll();
        res.json(agendamentos);
    } catch (error) {
        console.error("Erro ao listar agendamentos:", error);
        res.status(500).json({ error: "Erro ao listar agendamentos", details: error.message });
    }
};

exports.buscarPorId = async (req, res) => {
    try {
        const agendamento = await Agendamento.findByPk(req.params.id);
        if (!agendamento) return res.status(404).json({ error: "Agendamento não encontrado" });
        res.json(agendamento);
    } catch (error) {
        console.error("Erro ao buscar agendamento:", error);
        res.status(500).json({ error: "Erro ao buscar agendamento", details: error.message });
    }
};

exports.atualizar = async (req, res) => {
    try {
        const agendamento = await Agendamento.findByPk(req.params.id);
        if (!agendamento) return res.status(404).json({ error: "Agendamento não encontrado" });
        if (Object.prototype.hasOwnProperty.call(req.body, "status")) {
            if (!["pendente", "concluido", "cancelado"].includes(req.body.status)) return res.status(400).json({error: "Status inválido"});
            if (agendamento.status !== "pendente" && agendamento.status !== req.body.status) return res.status(409).json({error: "Atendimento já encerrado"});
        }
        await agendamento.update(req.body);
        res.json(agendamento);
    } catch (error) {
        console.error("Erro ao atualizar agendamento:", error);
        res.status(500).json({ error: "Erro ao atualizar agendamento", details: error.message });
    }
};

exports.deletar = async (req, res) => {
    try {
        const agendamento = await Agendamento.findByPk(req.params.id);
        if (!agendamento) return res.status(404).json({ error: "Agendamento não encontrado" });
        await agendamento.destroy();
        res.status(204).end();
    } catch (error) {
        console.error("Erro ao deletar agendamento:", error);
        res.status(500).json({ error: "Erro ao deletar agendamento", details: error.message });
    }
};
