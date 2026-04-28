const express = require("express");
const app = express();

const pedidoService = require("./pedidoService");

app.use(express.json());

app.post("/pedidos", (req, res) => {
    const { cliente, itens } = req.body;

    if (!cliente || !itens || itens.length === 0) {
        return res.status(400).json({
            erro: "Cliente e itens são obrigatórios"
        });
    }

    try {
        const pedido = pedidoService.criarPedido(cliente, itens);
        res.status(201).json(pedido);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

app.get("/pedidos", (req, res) => {
    res.json(pedidoService.listarPedidos());
});

app.patch("/pedidos/:id/status", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    try {
        const pedido = pedidoService.atualizarStatus(id, status);
        res.json(pedido);
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

app.delete("/pedidos/:id", (req, res) => {
    const { id } = req.params;

    try {
        pedidoService.deletarPedido(id);
        res.json({ mensagem: "Pedido removido com sucesso" });
    } catch (erro) {
        res.status(400).json({ erro: erro.message });
    }
});

app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001");
});