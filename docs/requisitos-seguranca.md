# Requisitos de Segurança

## 1. Objetivo

Os requisitos de segurança têm como objetivo garantir a proteção dos dados, das contas dos utilizadores e das funcionalidades do sistema ALL IN ORDER, prevenindo acessos não autorizados, utilização indevida e alterações não permitidas à informação.

## 2. Requisitos

### RS01 – Autenticação
O sistema deve exigir autenticação através de utilizador e palavra-passe para permitir o acesso às funcionalidades.

### RS02 – Proteção de palavras-passe
As palavras-passe dos utilizadores devem ser armazenadas através de mecanismos de hash seguros, nunca em texto simples.

### RS03 – Controlo de acessos
O sistema deve restringir o acesso às funcionalidades de acordo com o perfil atribuído a cada utilizador.

### RS04 – Gestão de sessões
O sistema deve permitir terminar a sessão e impedir a utilização de sessões já terminadas.

### RS05 – Proteção contra acessos não autorizados
O sistema deve impedir o acesso a páginas e operações restritas, mesmo através de acesso direto aos respetivos endereços.

### RS06 – Validação de dados
Os dados introduzidos pelos utilizadores devem ser validados para evitar entradas inválidas ou maliciosas.

### RS07 – Proteção contra ataques
O sistema deve implementar mecanismos de proteção contra ataques comuns, como SQL Injection e Cross-Site Scripting (XSS).

### RS08 – Confidencialidade
A informação financeira e os dados dos utilizadores apenas devem estar disponíveis a utilizadores devidamente autorizados.

### RS09 – Integridade dos dados
O sistema deve impedir alterações ou eliminações de informação por utilizadores sem autorização.

### RS10 – Proteção de contas
O sistema deve limitar tentativas consecutivas de autenticação falhadas, de forma a reduzir tentativas de acesso por força bruta.

### RS11 – Desativação de utilizadores
As contas desativadas devem perder imediatamente a capacidade de aceder ao sistema.

### RS12 – Registo de atividades
O sistema deve registar operações relevantes, como autenticações, alterações e eliminações de informação, identificando o utilizador responsável.

## 3. Considerações

Os mecanismos de segurança devem ser implementados de forma a proteger a informação armazenada e transmitida pelo sistema, garantindo que cada utilizador apenas consegue executar operações para as quais possui autorização.
