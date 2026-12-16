# Requisitos Não Funcionais — ALL IN ORDER

## 1. Introdução

Os requisitos não funcionais definem as características de qualidade, as condições de funcionamento e as restrições técnicas que o sistema ALL IN ORDER deverá respeitar.

Estes requisitos pretendem garantir que a aplicação seja segura, eficiente, intuitiva, fiável e de fácil manutenção.

## 2. Lista de Requisitos Não Funcionais

### RNF01 — Usabilidade
A interface do sistema deve ser intuitiva, organizada e de fácil utilização, permitindo que os utilizadores acedam às principais funcionalidades sem necessitarem de conhecimentos técnicos avançados.

### RNF02 — Desempenho
As operações comuns de consulta e navegação devem apresentar resultados num período máximo de 3 segundos, em condições normais de utilização.

### RNF03 — Segurança
As palavras-passe dos utilizadores devem ser armazenadas através de mecanismos seguros de hash, não podendo ser guardadas em texto simples.

### RNF04 — Controlo de acesso
O sistema deve garantir que cada utilizador apenas consegue aceder às funcionalidades e aos dados para os quais possui autorização.

### RNF05 — Integridade dos dados
O sistema deve garantir a consistência e integridade dos dados armazenados, impedindo registos inválidos e associações inexistentes entre entidades.

### RNF06 — Disponibilidade
A aplicação deve poder ser executada em ambiente local e disponibilizada através de um navegador web.

### RNF07 — Compatibilidade
A aplicação deve ser compatível com os principais navegadores web modernos, nomeadamente Google Chrome, Microsoft Edge e Mozilla Firefox.

### RNF08 — Responsividade
A interface deve adaptar-se a diferentes resoluções e dimensões de ecrã, incluindo computadores, tablets e dispositivos móveis.

### RNF09 — Manutenibilidade
O código-fonte deve estar organizado em componentes e módulos independentes, facilitando a identificação de erros, correções e futuras alterações.

### RNF10 — Escalabilidade
A arquitetura do sistema deve permitir a introdução de novas funcionalidades e suportar o crescimento do número de utilizadores, obras e registos financeiros.

### RNF11 — Persistência dos dados
O sistema deve garantir que os dados registados permanecem armazenados após o encerramento ou reinício da aplicação.

### RNF12 — Recuperação de dados
O sistema deve prever mecanismos de cópia de segurança e recuperação de dados, de forma a minimizar perdas de informação em caso de falha.

## 3. Considerações finais

Os requisitos não funcionais estabelecem as condições de qualidade e funcionamento que deverão orientar o desenvolvimento do ALL IN ORDER. Estes requisitos deverão ser considerados durante a implementação e validados através de testes adequados.
