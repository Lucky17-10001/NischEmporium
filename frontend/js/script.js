async function carregarProdutos() {
    try {
        const response = await fetch('http://localhost:3000/listar');

        if (!response.ok) {
            throw new Error('Erro ao buscar produtos');
        }
        
        const produtos = await response.json();
        exibirProdutos(produtos);
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

function exibirProdutos(produtos) {
    const produtosContainer = document.getElementById('produtos-container');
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