# Modelo da Base de Dados — ALL IN ORDER

## 1. Objetivo

Este documento define o modelo físico da base de dados do sistema ALL IN ORDER, identificando as tabelas, os respetivos atributos, tipos de dados, chaves primárias, chaves estrangeiras e restrições de integridade.

A base de dados será implementada utilizando PostgreSQL.

## 2. Organização da Base de Dados

O modelo é constituído por sete tabelas:

- perfil
- utilizador
- cliente
- obra
- categoria
- despesa
- registo_atividade

Cada instalação do ALL IN ORDER utilizará uma base de dados independente, sem partilha de informação entre empresas.

## 3. Definição das Tabelas

### 3.1 Tabela: perfil

Armazena os perfis de acesso disponíveis no sistema.

| Campo | Tipo de dados | Restrições |
|---|---|---|
| id_perfil | INTEGER | PK, NOT NULL |
| nome | VARCHAR(50) | NOT NULL, UNIQUE |
| descricao | TEXT | NULL |

Perfis inicialmente previstos:
- Administrador
- Gestor
- Consulta

### 3.2 Tabela: utilizador

Armazena os dados dos utilizadores que acedem ao sistema.

| Campo | Tipo de dados | Restrições |
|---|---|---|
| id_utilizador | INTEGER | PK, NOT NULL |
| nome | VARCHAR(100) | NOT NULL |
| email | VARCHAR(150) | NOT NULL, UNIQUE |
| password_hash | VARCHAR(255) | NOT NULL |
| data_criacao | TIMESTAMPTZ | NOT NULL |
| ativo | BOOLEAN | NOT NULL |
| id_perfil | INTEGER | FK, NOT NULL |

A chave estrangeira `id_perfil` referencia `perfil(id_perfil)`.

As palavras-passe serão armazenadas através de um hash seguro, nunca em texto simples.

### 3.3 Tabela: cliente

Armazena os dados dos clientes associados às obras.

| Campo | Tipo de dados | Restrições |
|---|---|---|
| id_cliente | INTEGER | PK, NOT NULL |
| nome | VARCHAR(120) | NOT NULL |
| nif | VARCHAR(9) | UNIQUE, NULL |
| email | VARCHAR(150) | NULL |
| telefone | VARCHAR(20) | NULL |
| morada | TEXT | NULL |

O NIF é opcional, mas, quando preenchido, deve ser único.

### 3.4 Tabela: obra

Armazena a informação relativa às obras geridas pelo sistema.

| Campo | Tipo de dados | Restrições |
|---|---|---|
| id_obra | INTEGER | PK, NOT NULL |
| nome | VARCHAR(150) | NOT NULL |
| descricao | TEXT | NULL |
| localizacao | VARCHAR(200) | NOT NULL |
| data_inicio | DATE | NOT NULL |
| data_conclusao_prevista | DATE | NULL |
| orcamento | NUMERIC(12,2) | NOT NULL |
| estado | VARCHAR(30) | NOT NULL |
| id_cliente | INTEGER | FK, NOT NULL |
| eliminado_em | TIMESTAMPTZ | NULL |

A chave estrangeira `id_cliente` referencia `cliente(id_cliente)`.

O campo `eliminado_em` permite implementar a eliminação lógica da obra, preservando o seu histórico financeiro.

O campo `estado` identifica a situação da obra, por exemplo:
- Planeada
- Em execução
- Concluída
- Suspensa

### 3.5 Tabela: categoria

Armazena as categorias utilizadas para classificar as despesas.

| Campo | Tipo de dados | Restrições |
|---|---|---|
| id_categoria | INTEGER | PK, NOT NULL |
| nome | VARCHAR(80) | NOT NULL, UNIQUE |
| descricao | TEXT | NULL |
| ativo | BOOLEAN | NOT NULL |

As categorias iniciais poderão incluir:
- Materiais
- Mão de obra
- Equipamentos
- Transporte
- Serviços externos
- Outros

O Administrador poderá criar novas categorias e desativar categorias existentes.

### 3.6 Tabela: despesa

Armazena as despesas associadas às obras.

| Campo | Tipo de dados | Restrições |
|---|---|---|
| id_despesa | INTEGER | PK, NOT NULL |
| descricao | VARCHAR(150) | NOT NULL |
| valor | NUMERIC(12,2) | NOT NULL |
| data | DATE | NOT NULL |
| observacoes | TEXT | NULL |
| id_obra | INTEGER | FK, NOT NULL |
| id_categoria | INTEGER | FK, NOT NULL |
| id_utilizador | INTEGER | FK, NOT NULL |
| eliminado_em | TIMESTAMPTZ | NULL |

As chaves estrangeiras são:
- `id_obra` referencia `obra(id_obra)`.
- `id_categoria` referencia `categoria(id_categoria)`.
- `id_utilizador` referencia `utilizador(id_utilizador)`.

O campo `eliminado_em` permite preservar o histórico das despesas eliminadas.

### 3.7 Tabela: registo_atividade

Armazena o histórico de operações relevantes realizadas pelos utilizadores.

| Campo | Tipo de dados | Restrições |
|---|---|---|
| id_registo | INTEGER | PK, NOT NULL |
| tipo_operacao | VARCHAR(50) | NOT NULL |
| descricao | TEXT | NOT NULL |
| data_hora | TIMESTAMPTZ | NOT NULL |
| id_utilizador | INTEGER | FK, NOT NULL |

A chave estrangeira `id_utilizador` referencia `utilizador(id_utilizador)`.

Esta tabela permite identificar quem realizou determinada operação e quando ocorreu.

## 4. Relações entre Tabelas

| Tabela de origem | Tabela relacionada | Chave estrangeira |
|---|---|---|
| utilizador | perfil | id_perfil |
| obra | cliente | id_cliente |
| despesa | obra | id_obra |
| despesa | categoria | id_categoria |
| despesa | utilizador | id_utilizador |
| registo_atividade | utilizador | id_utilizador |

## 5. Restrições de Integridade

A base de dados deverá respeitar as seguintes regras:

1. Todas as tabelas devem possuir uma chave primária.
2. As chaves estrangeiras devem garantir a integridade das relações entre tabelas.
3. O email dos utilizadores deve ser único.
4. O nome dos perfis deve ser único.
5. O nome das categorias deve ser único.
6. Os valores dos orçamentos não podem ser negativos.
7. Os valores das despesas devem ser superiores a zero.
8. A data de conclusão prevista não pode ser anterior à data de início da obra.
9. Não devem ser eliminados fisicamente registos que tenham informação financeira ou histórica associada.
10. Os utilizadores desativados não podem efetuar operações no sistema.

## 6. Regras de Eliminação

A eliminação de obras e despesas será realizada através de eliminação lógica.

Quando uma obra ou despesa for eliminada, será preenchido o respetivo campo `eliminado_em`, preservando o registo na base de dados.

As relações entre tabelas deverão utilizar restrições de integridade referencial, evitando a eliminação física acidental de informação relacionada.

## 7. Conclusão

O modelo da base de dados estabelece a estrutura necessária para armazenar e gerir a informação do ALL IN ORDER.

A definição das tabelas, dos tipos de dados, das chaves e das restrições permite avançar para a implementação da base de dados em PostgreSQL, servindo também de referência para o desenvolvimento do backend.
