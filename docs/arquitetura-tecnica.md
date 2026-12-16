# Arquitetura Técnica — ALL IN ORDER

## 1. Objetivo

Este documento apresenta a arquitetura técnica do sistema ALL IN ORDER, identificando os principais componentes tecnológicos, as respetivas responsabilidades e a forma como comunicam entre si.

A arquitetura tem como objetivo garantir uma estrutura organizada, modular e escalável, facilitando o desenvolvimento, a manutenção e a evolução futura da aplicação.

## 2. Modelo de Disponibilização

O ALL IN ORDER será desenvolvido como uma aplicação web, acessível através de um navegador de Internet.

O sistema será comercializado individualmente a cada empresa, sendo que cada instalação terá a sua própria base de dados, garantindo a independência e separação da informação entre diferentes clientes.

A aplicação será alojada num servidor, permitindo o acesso através da Internet aos utilizadores devidamente autenticados.

## 3. Arquitetura do Sistema

O sistema seguirá uma arquitetura de três camadas:

### 3.1 Camada de Apresentação (Frontend)

Responsável pela interface gráfica e pela interação com os utilizadores.

Tecnologias:
- React;
- TypeScript;
- Vite.

Responsabilidades:
- Apresentar as páginas e funcionalidades da aplicação.
- Permitir a introdução e consulta de dados.
- Apresentar indicadores e gráficos financeiros.
- Enviar pedidos ao backend.
- Apresentar os resultados e mensagens devolvidos pelo sistema.

### 3.2 Camada de Lógica de Negócio (Backend)

Responsável pelo processamento dos pedidos, execução das regras de negócio e comunicação com a base de dados.

Tecnologias:
- Python;
- FastAPI.

Responsabilidades:
- Gerir a autenticação dos utilizadores.
- Aplicar as permissões de acesso.
- Validar os dados recebidos.
- Gerir obras, clientes, despesas e categorias.
- Calcular indicadores financeiros.
- Gerar relatórios.
- Comunicar com a base de dados.

### 3.3 Camada de Dados (Base de Dados)

Responsável pelo armazenamento e organização persistente da informação.

Tecnologia:
- PostgreSQL.

Responsabilidades:
- Armazenar os dados dos utilizadores e respetivos perfis.
- Armazenar clientes e obras.
- Armazenar despesas e categorias.
- Guardar o histórico de atividades.
- Garantir a integridade e consistência dos dados.

Cada instalação do ALL IN ORDER utilizará uma base de dados independente.

## 4. Comunicação entre Componentes

A comunicação entre o frontend e o backend será realizada através de uma API REST, utilizando o protocolo HTTP/HTTPS.

Os dados serão transmitidos no formato JSON.

O backend será responsável por receber os pedidos do frontend, processar a informação, comunicar com a base de dados e devolver uma resposta.

O frontend apresentará os resultados recebidos ao utilizador.

## 5. Segurança

A arquitetura deverá contemplar os seguintes mecanismos de segurança:

- Autenticação dos utilizadores.
- Controlo de acessos de acordo com os perfis definidos.
- Proteção das palavras-passe através de mecanismos de hash seguros.
- Validação dos dados recebidos pelo backend.
- Proteção contra acessos não autorizados.
- Utilização de HTTPS na comunicação em produção.
- Proteção das credenciais e configurações de acesso à base de dados.

## 6. Organização Tecnológica

O projeto será organizado em dois componentes principais:

- **Frontend:** aplicação desenvolvida em React e TypeScript.
- **Backend:** serviço desenvolvido em Python com FastAPI.

A base de dados PostgreSQL será utilizada pelo backend para armazenar e consultar a informação da aplicação.

## 7. Diagrama da Arquitetura

A arquitetura geral do sistema será representada por três componentes principais:

1. Frontend (React + TypeScript).
2. Backend (Python + FastAPI).
3. Base de dados (PostgreSQL).

O frontend comunica exclusivamente com o backend através da API REST. O backend é responsável pela comunicação com a base de dados, não existindo acesso direto à base de dados a partir do frontend.

## 8. Conclusão

A arquitetura técnica definida permite separar a interface gráfica, a lógica de negócio e o armazenamento de dados.

Esta separação facilita a manutenção, a evolução e a implementação de novas funcionalidades, garantindo uma estrutura adequada aos objetivos do ALL IN ORDER.
