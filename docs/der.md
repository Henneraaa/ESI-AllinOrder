# Diagrama Entidade-Relacionamento — ALL IN ORDER

## 1. Objetivo

O Diagrama Entidade-Relacionamento (DER) representa a estrutura conceptual dos dados do sistema ALL IN ORDER, identificando as entidades, os seus atributos e as relações existentes entre elas.

## 2. Entidades

O modelo é constituído por sete entidades:

- Utilizador
- Perfil
- Cliente
- Obra
- Despesa
- Categoria
- RegistoAtividade

## 3. Diagrama

```mermaid
erDiagram
    PERFIL ||--o{ UTILIZADOR : define
    CLIENTE ||--o{ OBRA : possui
    OBRA ||--o{ DESPESA : inclui
    CATEGORIA ||--o{ DESPESA : classifica
    UTILIZADOR ||--o{ DESPESA : regista
    UTILIZADOR ||--o{ REGISTO_ATIVIDADE : realiza

    PERFIL {
        int idPerfil PK
        string nome
        string descricao
    }

    UTILIZADOR {
        int idUtilizador PK
        string nome
        string email
        string passwordHash
        datetime dataCriacao
        boolean estado
        int idPerfil FK
    }

    CLIENTE {
        int idCliente PK
        string nome
        string nif
        string email
        string telefone
        string morada
    }

    OBRA {
        int idObra PK
        string nome
        string descricao
        string localizacao
        date dataInicio
        date dataConclusaoPrevista
        decimal orcamento
        string estado
        int idCliente FK
    }

    CATEGORIA {
        int idCategoria PK
        string nome
        string descricao
    }

    DESPESA {
        int idDespesa PK
        string descricao
        decimal valor
        date data
        string observacoes
        int idObra FK
        int idCategoria FK
        int idUtilizador FK
    }

    REGISTO_ATIVIDADE {
        int idRegisto PK
        string tipoOperacao
        string descricao
        datetime dataHora
        int idUtilizador FK
    }
```

<img width="1916" height="2520" alt="image" src="https://github.com/user-attachments/assets/58ae1827-f02a-40f9-a52c-fa80528d6a44" />


## 4. Relações e Cardinalidades

| Relação | Cardinalidade | Descrição |
|---|---|---|
| Perfil — Utilizador | 1:N | Um perfil pode estar associado a vários utilizadores. Cada utilizador possui um perfil. |
| Cliente — Obra | 1:N | Um cliente pode estar associado a várias obras. Cada obra pertence a um único cliente. |
| Obra — Despesa | 1:N | Uma obra pode conter várias despesas. Cada despesa pertence a uma obra. |
| Categoria — Despesa | 1:N | Uma categoria pode classificar várias despesas. Cada despesa pertence a uma categoria. |
| Utilizador — Despesa | 1:N | Um utilizador pode registar várias despesas. Cada despesa identifica o utilizador responsável. |
| Utilizador — RegistoAtividade | 1:N | Um utilizador pode realizar várias operações registadas no sistema. |

## 5. Regras de Integridade

1. Cada entidade possui uma chave primária que permite identificar univocamente os seus registos.
2. Cada utilizador deve estar associado a um único perfil.
3. O email dos utilizadores deve ser único.
4. Cada obra deve estar associada a um único cliente.
5. Cada despesa deve estar associada a uma única obra, categoria e utilizador.
6. Cada registo de atividade deve identificar o utilizador responsável.
7. Os valores das despesas e dos orçamentos não podem ser negativos.
8. As referências entre entidades devem respeitar a integridade referencial.

## 6. Arquitetura de Dados

Cada instalação do ALL IN ORDER utilizará uma base de dados independente, pertencente à respetiva empresa.

Não existirá partilha de dados entre diferentes instalações do sistema.

## 7. Conclusão

O DER estabelece a estrutura conceptual dos dados do ALL IN ORDER e servirá de referência para a construção do modelo da base de dados, incluindo a definição das tabelas, atributos, chaves primárias, chaves estrangeiras e restrições.
