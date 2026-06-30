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

        let valor = prestador.preco_hora;

        if (modalidade === "imediato") {
            valor = valor * 1.20;
        }

        const agendamento = await Agendamento.create({
            cliente_id,
            prestador_id,
            endereco,
            data_hora,
            modalidade,
            valor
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
