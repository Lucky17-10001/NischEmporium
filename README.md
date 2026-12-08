# NischEmporium – Loja Virtual de Produtos Geek

## Descrição

Projeto de uma loja virtual de produtos geek, desenvolvido para apresentar produtos de diferentes categorias, permitindo que os usuários visualizem informações sobre os produtos e que o administrador gerencie o catálogo.

O sistema permite listar produtos cadastrados, adicionar novos produtos, consultar produtos, atualizar informações e excluir registros.

## Wireframes

### Página inicial
![Wireframe da página inicial](docs/index_wireframe.drawio.png)

### Painel administrativo
![Wireframe do painel administrativo](docs/admin_wireframe.drawio.png)

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- MariaDB
- MySQL2
- Insomnia
- Visual Studio Code

## Instalação e execução

1. Clone o repositório:
   `git clone https://github.com/Lucky17-10001/GeekStore.git`

2. Acesse a pasta do backend:
   `cd backend`

3. Instale as dependências:
   `npm install`

4. Execute o script `db/schema.sql` no MariaDB.

5. Inicie o servidor:
   `node server.js`

6. A API estará disponível em:
   `http://localhost:3000`

7. Abra o arquivo `frontend/index.html` no navegador para acessar a loja.

## Prints do site

### Site principal
![print 1](docs/print_site1.png)
![print 2](docs/print_site2.png)
![print 3](docs/print_site3.png)
![print 4](docs/print_site4.png)

### Área administrativa
![print 5](docs/print_site5.png)

## Rotas da API

### Produtos

- GET `/listar` – Listar todos os produtos.
- POST `/cadastrar` – Cadastrar um novo produto.
- PUT `/atualizar/:id` – Atualizar um produto existente.
- DELETE `/deletar/:id` – Excluir um produto.

## Testes realizados no Insomnia

### Produtos

1. Cadastrar produto

![Cadastrar produto](docs/02-teste-post-cadastrar.png)

2. Listar produtos

![Listar produtos](docs/01-teste-get-listar.png)

3. Atualizar produto

![Atualizar produto](docs/03-teste-put-atualizar.png)

4. Excluir produto

![Deletar produto](docs/04-teste-delete-deletar.png)

5. Verificar exclusão do produto

![Verificar exclusão do produto](docs/05-teste-get-verificar-exclusao.png)

## Requisitos funcionais

- RF001 – Listar produtos cadastrados.
- RF002 – Cadastrar produtos.
- RF003 – Atualizar informações dos produtos.
- RF004 – Excluir produtos.
- RF005 – Pesquisar produtos pelo nome.
- RF006 – Exibir produtos dinamicamente na página inicial.
- RF007 – Permitir o gerenciamento dos produtos pelo painel administrativo.

## Autor

Projeto acadêmico desenvolvido como atividade de desenvolvimento web.
