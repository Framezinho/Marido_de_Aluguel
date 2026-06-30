const Prestador = require("../models/Prestador");

exports.listar = async (req, res) => {
    const lista = await Prestador.findAll();
    res.json(lista);
};

exports.cadastrar = async (req, res) => {
    const novo = await Prestador.create(req.body);
    res.json(novo);
};

exports.buscarCidade = async (req, res) => {
    const cidade = req.params.cidade;
    const lista = await Prestador.findAll({
        where: {
            cidade: cidade
        }
    });
    res.json(lista);
};
