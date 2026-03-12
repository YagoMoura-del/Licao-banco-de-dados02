const produto = require('../Models/produto');

exports.getAllProdutos = (req, res) => {
    produto.getAllProdutos((err, produtos) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(produtos);
        }
    });
};

exports.getProdutoById = (req, res) => {
    produto.getProdutoById(req.params.id, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else if (result) {
            res.json(result);
        } else {
            res.status(404).send({ message: 'Produto não encontrado' });
        }
    });
}; 

exports.createProduto = (req, res) => {
    produto.createProduto(req.body, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.status(201).json(result);
        }
    });
};

exports.updateProduto = (req, res) => {
    produto.updateProduto(req.params.id, req.body, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else if (result.changes) {
            res.status(200).json(result);
        } else {
            res.status(404).send({ message: 'Produto não encontrado' });
        }
    });
};

exports.deleteProduto = (req, res) => {
    produto.deleteProduto(req.params.id, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else if (result.changes) {
            res.status(200).json({ message: 'Produto deletado com sucesso' });
        } else {
            res.status(404).send({ message: 'Produto não encontrado' });
        }
    });
};