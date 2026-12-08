
let produtoEditando = null;

const dialog = document.getElementById('dialog-produto');
const submitForm = document.getElementById('form-gerenciar-produto');

document.getElementById('abrir-dialog').addEventListener('click', function() {
    produtoEditando = null;
    submitForm.reset();
    dialog.querySelector('h2').textContent = 'Adicionar Novo Produto';
    dialog.showModal();
});

document.getElementById('fechar-dialog').addEventListener('click', function() {
    dialog.close();
});

function carregarProdutos() {
    fetch('http://localhost:3000/listar')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao buscar produtos');
            }
            return response.json();
        })
        .then(produtos => {
            const corpoTabela = document.getElementById('corpo-tabela-produtos');
            corpoTabela.innerHTML = '';

            produtos.forEach(produto => {
                const row = document.createElement('tr');

                row.innerHTML = `
                    <td>${produto.nome}</td>
                    <td>
                        <img src="${produto.imagem_url}" alt="${produto.nome}" class="imagem-produto">
                    </td>
                    <td>${produto.categoria}</td>
                    <td>R$ ${Number(produto.preco).toFixed(2)}</td>
                    <td>${produto.quantidade}</td>
                    <td>
                        <button onclick="editarProduto('${produto.id}')">Editar</button>
                        <button onclick="excluirProduto('${produto.id}')">Excluir</button>
                    </td>
                `;

                corpoTabela.appendChild(row);
            });
        })
        .catch(error => {
            console.error('Erro ao buscar produtos:', error);
        });
}

carregarProdutos();

submitForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(submitForm);
    const data = Object.fromEntries(formData.entries());
    data.destaque = document.getElementById('destaque').checked;

    const editando = produtoEditando !== null;

    const url = editando
        ? `http://localhost:3000/atualizar/${produtoEditando}`
        : 'http://localhost:3000/cadastrar';

    const metodo = editando ? 'PUT' : 'POST';

    fetch(url, {
        method: metodo,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro ao salvar produto');
        }
        return response.json();
    })
    .then(() => {
        alert(editando
            ? 'Produto atualizado com sucesso!'
            : 'Produto cadastrado com sucesso!');

        dialog.close();
        submitForm.reset();
        produtoEditando = null;
        dialog.querySelector('h2').textContent = 'Adicionar Novo Produto';

        carregarProdutos();
    })
    .catch(error => {
        console.error(error);
        alert('Erro ao salvar produto.');
    });
});

function editarProduto(id) {
    fetch('http://localhost:3000/listar')
        .then(response => response.json())
        .then(produtos => {
            const produto = produtos.find(p => p.id == id);

            if (!produto) return;

            produtoEditando = id;

            Object.keys(produto).forEach(chave => {
                const campo = submitForm.elements[chave];

                if (!campo) return;

                if (chave === 'condicao') {
                    const radio = submitForm.querySelector(
                        `input[name="condicao"][value="${produto[chave]}"]`
                    );
                    if (radio) radio.checked = true;
                } else if (campo.type === 'checkbox') {
                    campo.checked = Boolean(produto[chave]);
                } else if (campo.type !== 'radio') {
                    campo.value = produto[chave] ?? '';
                }
            });

            dialog.querySelector('h2').textContent = 'Editar Produto';
            dialog.showModal();
        })
        .catch(error => {
            console.error(error);
            alert('Erro ao carregar produto.');
        });
}

function excluirProduto(id) {
    if (!confirm('Tem certeza que deseja excluir este produto?')) {
        return;
    }

    fetch(`http://localhost:3000/deletar/${id}`, {
        method: 'DELETE'
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro ao excluir produto');
        }

        alert('Produto excluído com sucesso!');
        carregarProdutos();
    })
    .catch(error => {
        console.error(error);
        alert('Erro ao excluir produto.');
    });
}

const campoBusca = document.getElementById('buscar-produto');

campoBusca.addEventListener('input', function() {
    const termo = campoBusca.value.toLowerCase();
    const linhas = document.querySelectorAll('#corpo-tabela-produtos tr');

    linhas.forEach(linha => {
        const nome = linha.cells[0].textContent.toLowerCase();
        linha.style.display = nome.includes(termo) ? '' : 'none';
    });
});
