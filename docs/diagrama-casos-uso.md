# Diagrama de Casos de Uso — ALL IN ORDER

## 1. Objetivo

O Diagrama de Casos de Uso representa as funcionalidades disponibilizadas pelo sistema ALL IN ORDER e a forma como os diferentes atores interagem com a aplicação.

O objetivo é identificar as operações que cada perfil de utilizador pode executar, de acordo com as permissões definidas.

## 2. Atores

O sistema contempla três atores principais:

### 2.1 Administrador

Possui acesso total às funcionalidades de gestão do sistema.

Pode gerir utilizadores e permissões, criar e editar obras, gerir despesas e categorias, consultar informação financeira e exportar relatórios.

### 2.2 Gestor

É responsável pela gestão das obras e respetiva informação financeira.

Pode criar e editar obras, registar e editar despesas, consultar o histórico de despesas, indicadores financeiros e relatórios.

### 2.3 Consulta

Possui permissões exclusivamente de visualização.

Pode consultar obras, despesas, gráficos e relatórios, sem possibilidade de alterar informação.

## 3. Casos de Uso

Os principais casos de uso do sistema são:

- Autenticar utilizador.
- Consultar obras.
- Criar obras.
- Editar obras.
- Eliminar obras.
- Consultar despesas.
- Registar despesas.
- Editar despesas.
- Eliminar despesas.
- Gerir categorias.
- Consultar relatórios.
- Exportar relatórios em PDF.
- Consultar gráficos financeiros.
- Gerir utilizadores.
- Gerir permissões.
- Consultar histórico de atividades.

## 4. Distribuição de Permissões

| Caso de Uso | Administrador | Gestor | Consulta |
|---|---|---|---|
| Autenticar | Sim | Sim | Sim |
| Consultar obras | Sim | Sim | Sim |
| Criar obras | Sim | Sim | Não |
| Editar obras | Sim | Sim | Não |
| Eliminar obras | Sim | Não | Não |
| Consultar despesas | Sim | Sim | Sim |
| Registar despesas | Sim | Sim | Não |
| Editar despesas | Sim | Sim | Não |
| Eliminar despesas | Sim | Não | Não |
| Gerir categorias | Sim | Não | Não |
| Consultar relatórios | Sim | Sim | Sim |
| Exportar relatórios | Sim | Sim | Sim |
| Consultar gráficos | Sim | Sim | Sim |
| Gerir utilizadores | Sim | Não | Não |
| Gerir permissões | Sim | Não | Não |
| Consultar histórico de atividades | Sim | Não | Não |

<img width="5116" height="1538" alt="image" src="https://github.com/user-attachments/assets/256be66a-1df0-44cd-8171-dd499bc25a56" />


## 5. Conclusão

O Diagrama de Casos de Uso permite identificar as funcionalidades do ALL IN ORDER e estabelecer a relação entre os diferentes perfis de utilizador e as operações disponíveis.

Este modelo servirá de referência para o desenvolvimento e para a definição dos testes de aceitação das funcionalidades.
