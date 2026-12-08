async function carregarProdutos() {
    try {
        const response = await fetch('http://localhost:3000/listar');

        if (!response.ok) {
            throw new Error('Erro ao buscar produtos');
        }

        const produtos = await response.json();
        const produtosDestaque = produtos.filter(
            produto => Number(produto.destaque) === 1
        );

        exibirProdutos(produtosDestaque, 'produtos-container');
        exibirProdutos(produtos, 'todos-produtos-container');
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

function exibirProdutos(produtos, containerId) {
    const produtosContainer = document.getElementById(containerId);

    if (!produtosContainer) {
        console.error(`Container não encontrado: ${containerId}`);
        return;
    }

    produtosContainer.innerHTML = '';

    produtos.forEach(produto => {
        const produtoElement = document.createElement('div');
        produtoElement.className = 'product-item';
        produtoElement.innerHTML = `
            <img src="${produto.imagem_url}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p>Preço: R$ ${Number(produto.preco).toFixed(2)}</p>
            <p>Descrição: ${produto.descricao}</p>
        `;

        produtosContainer.appendChild(produtoElement);
    });
}

document.addEventListener('DOMContentLoaded', carregarProdutos);