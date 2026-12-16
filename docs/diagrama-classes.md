# Diagrama de Classes — ALL IN ORDER

## 1. Objetivo

O diagrama de classes representa a estrutura lógica do sistema ALL IN ORDER, identificando as classes, os seus atributos, métodos e relações.

Este modelo permite compreender como os diferentes elementos da aplicação se organizam e interagem durante a execução.

## 2. Classes Identificadas

O sistema é constituído pelas seguintes classes principais:

- **Utilizador:** representa os utilizadores que acedem à aplicação e executam operações.
- **Perfil:** representa os níveis de acesso e permissões disponíveis.
- **Cliente:** representa os clientes associados às obras.
- **Obra:** representa uma obra e permite gerir a respetiva informação e orçamento.
- **Despesa:** representa os custos associados a uma obra.
- **Categoria:** permite classificar e organizar as despesas.
- **RegistoAtividade:** permite registar operações relevantes realizadas pelos utilizadores.

## 3. Atributos e Métodos

Cada classe possui atributos que representam as suas características e métodos que representam as operações que pode executar.

Os atributos e métodos encontram-se representados no diagrama de classes.

## 4. Relações entre Classes

| Relação | Cardinalidade | Descrição |
|---|---|---|
| Perfil — Utilizador | 1:N | Um perfil pode estar associado a vários utilizadores. |
| Cliente — Obra | 1:N | Um cliente pode estar associado a várias obras. |
| Obra — Despesa | 1:N | Uma obra pode conter várias despesas. |
| Categoria — Despesa | 1:N | Uma categoria pode classificar várias despesas. |
| Utilizador — Despesa | 1:N | Um utilizador pode registar várias despesas. |
| Utilizador — RegistoAtividade | 1:N | Um utilizador pode gerar vários registos de atividade. |


<img width="1604" height="2510" alt="image" src="https://github.com/user-attachments/assets/df862084-9656-4316-baf5-b3150d6ae317" />


## 5. Conclusão

O diagrama de classes estabelece a organização lógica dos principais elementos do ALL IN ORDER, servindo de referência para a implementação das funcionalidades e da lógica de negócio da aplicação.
