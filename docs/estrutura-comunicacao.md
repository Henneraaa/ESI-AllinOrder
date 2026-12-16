# Estrutura de Comunicação — ALL IN ORDER

## 1. Objetivo

Este documento define a estrutura de comunicação entre os diferentes componentes do sistema ALL IN ORDER, especificando os mecanismos utilizados para transmitir informação entre o frontend, o backend e a base de dados.

## 2. Comunicação entre Componentes

O sistema utilizará uma arquitetura cliente-servidor, na qual o frontend comunica com o backend através de uma API REST.

A comunicação será organizada da seguinte forma:

- O frontend envia pedidos ao backend através de HTTP/HTTPS.
- Os pedidos e respostas utilizam o formato JSON para transmissão de dados.
- O backend recebe os pedidos, valida a informação e executa as regras de negócio.
- O backend comunica com a base de dados PostgreSQL para consultar, inserir, atualizar ou eliminar informação.
- O backend devolve uma resposta ao frontend, que apresenta o resultado ao utilizador.

O frontend não terá acesso direto à base de dados.

## 3. Estrutura dos Pedidos

A API REST utilizará os seguintes métodos HTTP:

| Método | Finalidade | Exemplo |
|---|---|---|
| GET | Consultar informação | Consultar obras |
| POST | Criar novos registos | Registar uma despesa |
| PUT | Atualizar registos existentes | Editar uma obra |
| PATCH | Atualizar parcialmente um registo | Alterar o estado de uma obra |
| DELETE | Eliminar registos | Eliminar uma despesa |

## 4. Organização dos Endpoints

Os endpoints serão organizados por recursos e funcionalidades.

### 4.1 Autenticação
- POST /api/auth/login — Autenticar um utilizador.
- POST /api/auth/logout — Terminar a sessão.

### 4.2 Utilizadores
- GET /api/users — Consultar utilizadores.
- POST /api/users — Criar um utilizador.
- GET /api/users/{id} — Consultar um utilizador específico.
- PUT /api/users/{id} — Atualizar os dados de um utilizador.
- DELETE /api/users/{id} — Desativar um utilizador.

### 4.3 Obras
- GET /api/obras — Consultar obras.
- POST /api/obras — Criar uma obra.
- GET /api/obras/{id} — Consultar os detalhes de uma obra.
- PUT /api/obras/{id} — Atualizar uma obra.
- DELETE /api/obras/{id} — Eliminar uma obra.

### 4.4 Despesas
- GET /api/despesas — Consultar despesas.
- POST /api/despesas — Registar uma despesa.
- GET /api/despesas/{id} — Consultar uma despesa específica.
- PUT /api/despesas/{id} — Atualizar uma despesa.
- DELETE /api/despesas/{id} — Eliminar uma despesa.

### 4.5 Clientes
- GET /api/clientes — Consultar clientes.
- POST /api/clientes — Criar um cliente.
- GET /api/clientes/{id} — Consultar um cliente específico.
- PUT /api/clientes/{id} — Atualizar um cliente.
- DELETE /api/clientes/{id} — Eliminar um cliente.

### 4.6 Categorias
- GET /api/categorias — Consultar categorias.
- POST /api/categorias — Criar uma categoria.
- PUT /api/categorias/{id} — Atualizar uma categoria.
- DELETE /api/categorias/{id} — Eliminar uma categoria.

### 4.7 Relatórios e Indicadores
- GET /api/relatorios — Consultar informação para relatórios.
- GET /api/relatorios/exportar — Exportar relatórios em PDF.
- GET /api/dashboard — Consultar indicadores financeiros.
- GET /api/obras/{id}/saldo — Consultar o saldo disponível de uma obra.

Os endpoints apresentados constituem uma proposta inicial e poderão ser ajustados durante a implementação.

## 5. Formato dos Dados

Os dados serão transmitidos em formato JSON.

Exemplo de pedido para registar uma despesa:

```json
{
  "descricao": "Compra de materiais",
  "valor": 450.00,
  "data": "2026-12-16",
  "observacoes": "Materiais para construção",
  "idObra": 1,
  "idCategoria": 2
}
```

Exemplo de resposta do backend:

```json
{
  "idDespesa": 15,
  "descricao": "Compra de materiais",
  "valor": 450.00,
  "estado": "Registada"
}
```

## 6. Respostas e Tratamento de Erros

A API utilizará códigos de estado HTTP para indicar o resultado dos pedidos.

| Código | Significado |
|---|---|
| 200 | Pedido executado com sucesso. |
| 201 | Registo criado com sucesso. |
| 204 | Operação concluída sem conteúdo de resposta. |
| 400 | Pedido inválido. |
| 401 | Utilizador não autenticado. |
| 403 | Utilizador sem permissões suficientes. |
| 404 | Recurso não encontrado. |
| 422 | Dados recebidos não cumprem as validações. |
| 500 | Erro interno do servidor. |

O backend deverá devolver mensagens de erro claras, sem expor informação técnica sensível.

## 7. Autenticação e Segurança da Comunicação

A comunicação entre frontend e backend deverá respeitar os mecanismos de segurança definidos para o sistema.

Estão previstos os seguintes mecanismos:

- Utilização de HTTPS em ambiente de produção.
- Autenticação dos utilizadores através do endpoint de login.
- Utilização de um mecanismo seguro de gestão de sessões ou tokens de autenticação.
- Verificação das permissões no backend antes da execução das operações.
- Validação dos dados recebidos.
- Proteção dos endpoints contra acessos não autorizados.

## 8. Fluxo de Comunicação

O fluxo geral de comunicação será:

1. O utilizador executa uma ação no frontend.
2. O frontend envia um pedido HTTP ao backend.
3. O backend recebe e valida o pedido.
4. O backend verifica a autenticação e as permissões do utilizador.
5. O backend executa a operação solicitada.
6. Quando necessário, o backend consulta ou altera informação na base de dados.
7. O backend devolve uma resposta ao frontend.
8. O frontend apresenta o resultado ao utilizador.

## 9. Conclusão

A estrutura de comunicação definida permite estabelecer uma separação clara entre a interface gráfica, a lógica de negócio e o armazenamento de dados.

A utilização de uma API REST e do formato JSON facilita a integração entre frontend e backend, permitindo desenvolver e testar os componentes de forma independente.
