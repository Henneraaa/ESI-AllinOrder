# Modelo de Dados — ALL IN ORDER

## 1. Objetivo

O modelo de dados do ALL IN ORDER tem como objetivo identificar e organizar as entidades, os respetivos atributos e as relações necessárias para suportar as funcionalidades do sistema.

## 2. Arquitetura de utilização

O ALL IN ORDER será comercializado individualmente a cada empresa.

Cada empresa terá a sua própria instalação e base de dados, garantindo a separação da informação entre diferentes clientes do software.

Desta forma, não será implementada uma arquitetura multiempresa com partilha da mesma base de dados.

Cada instalação terá os seus próprios utilizadores, perfis, clientes, obras, despesas, categorias e registos de atividade.

## 3. Entidades identificadas

O modelo de dados é constituído pelas seguintes entidades:

- **Utilizador:** armazena os dados dos utilizadores que acedem ao sistema.
- **Perfil:** define os níveis de acesso e as permissões dos utilizadores.
- **Cliente:** armazena os dados dos clientes associados às obras.
- **Obra:** representa as obras geridas através da aplicação.
- **Despesa:** regista os custos associados às obras.
- **Categoria:** permite classificar e organizar as despesas.
- **RegistoAtividade:** armazena o histórico de operações relevantes realizadas pelos utilizadores.

## 4. Atributos das entidades

### 4.1 Utilizador
- idUtilizador
- nome
- email
- palavraPasse
- dataCriacao
- estado
- idPerfil

### 4.2 Perfil
- idPerfil
- nome
- descricao

### 4.3 Cliente
- idCliente
- nome
- nif
- email
- telefone
- morada

### 4.4 Obra
- idObra
- nome
- descricao
- localizacao
- dataInicio
- dataConclusaoPrevista
- orcamento
- estado
- idCliente

### 4.5 Despesa
- idDespesa
- descricao
- valor
- data
- observacoes
- idObra
- idCategoria
- idUtilizador

### 4.6 Categoria
- idCategoria
- nome
- descricao

### 4.7 RegistoAtividade
- idRegisto
- tipoOperacao
- descricao
- dataHora
- idUtilizador

## 5. Relações entre entidades

| Relação | Cardinalidade |
|---|---|
| Perfil — Utilizador | 1:N |
| Cliente — Obra | 1:N |
| Obra — Despesa | 1:N |
| Categoria — Despesa | 1:N |
| Utilizador — Despesa | 1:N |
| Utilizador — RegistoAtividade | 1:N |

## 6. Regras de negócio

1. Cada utilizador possui um único perfil de acesso.
2. Um perfil pode estar associado a vários utilizadores.
3. Um cliente pode estar associado a várias obras.
4. Cada obra está associada a um único cliente.
5. Uma obra pode conter várias despesas.
6. Cada despesa pertence a uma única obra e a uma única categoria.
7. Um utilizador pode registar várias despesas.
8. Um utilizador pode gerar vários registos de atividade.
9. Cada instalação do ALL IN ORDER utiliza uma base de dados independente, sem partilha de informação entre empresas.

## 7. Conclusão

O modelo de dados estabelece a estrutura conceptual necessária ao funcionamento do ALL IN ORDER. A identificação das entidades, atributos, relações e regras de negócio servirá de base à elaboração do Diagrama Entidade-Relacionamento e à posterior definição do modelo da base de dados.
