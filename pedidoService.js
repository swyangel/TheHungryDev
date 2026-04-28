const { produtos, pedidos } = require("./database");

function criarPedido(cliente, itens) {
    let total = 0;

    itens.forEach(id => {
        const produto = produtos.find(p => p.id === id);

        if (!produto) {
            throw new Error("Produto não encontrado");
        }

        total += produto.preco;
    });

    const novoPedido = {
        id: pedidos.length + 1,
        cliente, 
        itens,
        total,
        status: "Pendente"
    };

    pedidos.push(novoPedido);

    return novoPedido;
}

function listarPedidos() {
    return pedidos;
}

function atualizarStatus(id, novoStatus) {
    const pedido = pedidos.find(p => p.id == id);

    if (!pedido) {
        throw new Error("Pedido não encontrado");
    }

    if (pedido.status === "Entregue") {
        throw new Error("Pedido já foi entregue e não pode ser alterado");
    }

    pedido.status = novoStatus;

    return pedido;
}

function deletarPedido(id) {
    const index = pedidos.findIndex(p => p.id == id);

    if (index === -1) {
        throw new Error("Pedido não encontrado");
    }

    const pedido = pedidos[index];

    if (pedido.status === "Em Preparo" || pedido.status === "Entregue") {
        throw new Error("Pedido não pode ser cancelado");
    }

    pedidos.splice(index, 1);
}

module.exports = {
    criarPedido,
    listarPedidos,
    atualizarStatus,
    deletarPedido
};