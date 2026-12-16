# Definição das Permissões dos Utilizadores

## 1. Objetivo

A gestão de permissões tem como objetivo controlar o acesso às funcionalidades e informações do sistema ALL IN ORDER, garantindo que cada utilizador apenas pode executar as operações correspondentes ao seu nível de responsabilidade.

## 2. Perfis de Utilizador

O sistema contempla três perfis de utilizador:

### 2.1 Administrador

O Administrador possui acesso total ao sistema, sendo responsável pela gestão dos utilizadores, atribuição de permissões, gestão das obras, despesas, categorias e definições da aplicação.

### 2.2 Gestor

O Gestor é responsável pela gestão das obras e respetiva informação financeira. Pode criar e editar obras, registar e editar despesas, consultar indicadores financeiros e aceder aos relatórios.

Não possui permissões para eliminar obras ou despesas, gerir utilizadores ou alterar as definições gerais do sistema.

### 2.3 Consulta

O perfil Consulta permite apenas visualizar a informação existente no sistema. Pode consultar obras, despesas, indicadores financeiros e relatórios, sem possibilidade de criar, editar ou eliminar dados.

## 3. Regras de Permissão

- Cada utilizador deve possuir um perfil de acesso.
- As permissões devem ser verificadas antes da execução de cada operação.
- Apenas o Administrador pode criar, editar, desativar utilizadores e alterar os respetivos perfis.
- A eliminação de obras e despesas está limitada ao Administrador.
- Os utilizadores desativados não podem aceder ao sistema.
- As operações não autorizadas devem ser bloqueadas pelo sistema.

## 4. Matriz de Permissões

| Funcionalidade | Administrador | Gestor | Consulta |
|---|---|---|---|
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
| Alterar permissões | Sim | Não | Não |
| Alterar definições | Sim | Não | Não |
