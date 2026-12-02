# Sistema de Gerenciamento de Funcionários

## 1. Sobre o projeto

O **Sistema de Gerenciamento de Funcionários** é uma API desenvolvida para uma empresa do ramo de tecnologia, com o objetivo de facilitar o gerenciamento e a organização das informações relacionadas aos funcionários, cargos e usuários do sistema.

A aplicação permite realizar operações de cadastro, consulta, atualização e exclusão de registros, além de oferecer um sistema de cadastro e login de usuários.

O projeto foi desenvolvido utilizando Node.js, Express e MySQL, com organização baseada na separação de rotas e conexão com o banco de dados.

## 2. Objetivo

O principal objetivo do projeto é desenvolver uma solução para auxiliar no gerenciamento interno de uma empresa de tecnologia, centralizando informações dos funcionários e dos cargos disponíveis.

Com isso, busca-se facilitar o acesso aos registros, tornar o gerenciamento mais organizado e aplicar conhecimentos de programação, desenvolvimento de APIs, banco de dados e Programação Orientada a Objetos (POO).

## 3. Funcionalidades

O sistema apresenta as seguintes funcionalidades:

- **Cadastro de funcionários:** permite registrar novos funcionários com informações pessoais e profissionais.
- **Consulta de funcionários:** permite visualizar os dados de um funcionário específico por meio de seu ID.
- **Listagem de funcionários:** apresenta uma lista com o ID, nome e cargo dos funcionários cadastrados.
- **Atualização de funcionários:** permite modificar as informações de um funcionário existente.
- **Exclusão de funcionários:** permite remover registros de funcionários.
- **Cadastro de cargos:** possibilita adicionar novos cargos e suas respectivas descrições.
- **Consulta e listagem de cargos:** permite visualizar os cargos cadastrados individualmente ou em uma lista.
- **Atualização e exclusão de cargos:** permite modificar ou remover cargos existentes.
- **Cadastro de usuários:** possibilita criar uma conta utilizando nome, e-mail e senha.
- **Login:** permite realizar a autenticação por meio do e-mail e da senha cadastrados.

## 4. Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| Node.js | Ambiente de execução JavaScript no servidor. |
| Express.js | Criação do servidor e gerenciamento das rotas HTTP. |
| MySQL | Sistema de gerenciamento do banco de dados relacional. |
| MySQL2 | Biblioteca responsável pela comunicação entre Node.js e MySQL. |
| bcrypt | Criptografia de senhas por meio de hash. |
| dotenv | Gerenciamento de variáveis de ambiente. |
| JavaScript | Linguagem utilizada no desenvolvimento da aplicação. |
| JSON | Formato utilizado para o envio e recebimento de dados pela API. |

## 5. Organização das pastas

A estrutura principal do projeto está organizada da seguinte maneira:

```text
funcionarios-poo/
│
├── funcionarios-router/
│   ├── cadastrarFuncionario.yml
│   ├── listarFuncionarios.yml
│   ├── consultarFuncionarios.yml
│   ├── atualizarFuncionario.yml
│   ├── excluirFuncionario.yml
│   ├── cadastrarCargo.yml
│   ├── listarCargos.yml
│   ├── consultarCargos.yml
│   ├── atualizarCargo.yml
│   ├── excluirCargo.yml
│   ├── cadastrarUsuario.yml
│   └── login.yml
│
├── src/
│   ├── databases/
│   │   └── conf.db.js
│   │
│   └── routers/
│       ├── funcionarios.js
│       ├── cargos.js
│       └── usuarios.js
│
├── funcempresa.sql
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

**Descrição dos diretórios e arquivos:**

- `server.js`: arquivo principal responsável por iniciar o servidor Express, configurar o recebimento de JSON e registrar as rotas.
- `src/databases/`: contém a configuração e a conexão com o banco de dados MySQL.
- `src/routers/`: reúne os arquivos responsáveis pelas rotas de funcionários, cargos e usuários.
- `funcionarios-router/`: contém os arquivos YAML utilizados para organizar e documentar as requisições HTTP.
- `funcempresa.sql`: arquivo responsável pela criação e inicialização da estrutura do banco de dados.
- `package.json`: contém as informações do projeto, scripts e dependências utilizadas.
- `.env`: arquivo utilizado para armazenar as configurações e credenciais de acesso ao banco de dados.

## 6. Requisitos para execução

Para executar o projeto, é necessário possuir:

- Node.js instalado.
- MySQL instalado e em funcionamento.
- Um editor de código, como o Visual Studio Code.
- Uma ferramenta para testar requisições HTTP, como Bruno ou Postman.

### Instalação e configuração

**1. Clone o repositório:**

```bash
git clone URL_DO_REPOSITORIO
```

**2. Acesse a pasta do projeto:**

```bash
cd funcionarios-poo
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Configure o banco de dados:**

No MySQL, importe o arquivo `funcempresa.sql`, responsável por criar o banco de dados `funcempresa` e suas respectivas tabelas.

**5. Configure as variáveis de ambiente:**

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=funcempresa
```

Preencha os valores de acordo com as configurações do seu MySQL.

**6. Inicie o servidor:**

Para executar normalmente:

```bash
npm start
```

Para executar em modo de desenvolvimento:

```bash
npm run dev
```

Após a inicialização, o servidor estará disponível em:

`http://localhost:2222`

## 7. Documentação das rotas

Todas as rotas recebem e retornam informações no formato JSON. As operações de cadastro e atualização utilizam o método POST e PUT, respectivamente, enquanto consultas utilizam GET e exclusões utilizam DELETE.

### 7.1. Rotas de funcionários

| Método | Rota | Descrição |
|---|---|---|
| POST | `/cadastrarFuncionario` | Cadastra um funcionário. |
| GET | `/listarFuncionarios` | Lista os funcionários cadastrados. |
| GET | `/consultarFuncionarios/:id` | Consulta um funcionário pelo ID. |
| PUT | `/atualizarFuncionario/:id` | Atualiza os dados de um funcionário. |
| DELETE | `/excluirFuncionario/:id` | Exclui um funcionário pelo ID. |

**Dados necessários para cadastrar um funcionário:**

```json
{
  "nome": "Nome do funcionário",
  "cpf": "000.000.000-00",
  "email": "email@empresa.com",
  "telefone": "(88) 90000-0000",
  "dataAdmssão": "01/01/2026",
  "cargo": "Desenvolvedor Back-end",
  "salario": 5000
}
```

**Campos para atualização:** nome, cpf, email, telefone, dataAdmissao, cargo e salario. A atualização pode ser feita informando apenas os campos que serão modificados.

### 7.2. Rotas de cargos

| Método | Rota | Descrição |
|---|---|---|
| POST | `/cadastrarCargo` | Cadastra um novo cargo. |
| GET | `/listarCargos` | Lista todos os cargos cadastrados. |
| GET | `/consultarCargos/:id` | Consulta um cargo pelo ID. |
| PUT | `/atualizarCargo/:id` | Atualiza as informações de um cargo. |
| DELETE | `/excluirCargo/:id` | Exclui um cargo pelo ID. |

**Dados necessários para cadastrar um cargo:**

```json
{
  "nome": "Desenvolvedor Back-end",
  "descricao": "Desenvolve a parte interna dos sistemas."
}
```

**Campos para atualização:** nome e descricao. É possível informar apenas o campo que será modificado.

### 7.3. Rotas de usuários

| Método | Rota | Descrição |
|---|---|---|
| POST | `/cadastrarUsuario` | Cadastra um novo usuário. |
| POST | `/login` | Realiza o login de um usuário. |

**Dados necessários para cadastrar um usuário:**

```json
{
  "nome": "Nome do usuário",
  "email": "usuario@email.com",
  "senha": "senha123"
}
```

**Dados necessários para realizar o login:**

```json
{
  "email": "usuario@email.com",
  "senha": "senha123"
}
```

O sistema verifica se o e-mail está cadastrado e compara a senha informada com o hash armazenado no banco de dados.

## 8. Banco de dados

O projeto utiliza o banco de dados relacional **funcempresa**, desenvolvido em MySQL. Ele possui três tabelas principais: `funcionarios`, `cargos` e `usuarios`.

### 8.1. Tabela funcionarios

Armazena as informações pessoais e profissionais dos funcionários da empresa.

| Campo | Tipo | Descrição |
|---|---|---|
| id | INT | Identificador único do funcionário, gerado automaticamente. |
| nome | VARCHAR(90) | Nome completo do funcionário. |
| cpf | VARCHAR(14) | CPF do funcionário. |
| email | VARCHAR(90) | Endereço de e-mail. |
| telefone | VARCHAR(20) | Número de telefone. |
| dataAdmissao | VARCHAR(10) | Data de admissão na empresa. |
| cargo | VARCHAR(90) | Cargo ocupado pelo funcionário. |
| salario | DECIMAL(10,0) | Salário do funcionário. |

### 8.2. Tabela cargos

Armazena os cargos existentes na empresa e suas respectivas descrições.

| Campo | Tipo | Descrição |
|---|---|---|
| id | INT | Identificador único do cargo, gerado automaticamente. |
| nome | VARCHAR(90) | Nome do cargo. |
| descricao | VARCHAR(200) | Descrição das atividades relacionadas ao cargo. |

### 8.3. Tabela usuarios

Armazena as informações dos usuários que possuem acesso ao sistema.

| Campo | Tipo | Descrição |
|---|---|---|
| id | INT | Identificador único do usuário, gerado automaticamente. |
| nome | VARCHAR(90) | Nome completo do usuário. |
| email | VARCHAR(90) | E-mail utilizado para realizar o login. |
| senha | VARCHAR(30) | Hash da senha do usuário. |

**Observação:** os identificadores `id` são chaves primárias e possuem incremento automático (`AUTO_INCREMENT`).

## 9. Autenticação e segurança

O sistema possui um mecanismo de cadastro e autenticação de usuários.

Para proteger as senhas, é utilizada a biblioteca **bcrypt**, que transforma as senhas em hashes antes de armazená-las no banco de dados. Durante o login, a senha informada é comparada com o hash registrado, sem a necessidade de armazenar a senha original.

Além disso, o projeto utiliza variáveis de ambiente por meio do `dotenv` para configurar as credenciais de conexão com o banco de dados, evitando deixá-las diretamente no código-fonte.

## 10. Tratamento de erros

O sistema possui verificações para identificar situações que podem comprometer a execução das operações.

Entre os tratamentos implementados estão:

- **Erro de preenchimento:** retorna o status HTTP 400 quando os campos obrigatórios do cadastro ou login não são informados.
- **E-mail já cadastrado:** retorna o status HTTP 409 quando o usuário tenta cadastrar um e-mail que já existe.
- **Falha na autenticação:** retorna o status HTTP 401 quando o e-mail ou a senha informados estão incorretos.
- **Registro não encontrado:** retorna o status HTTP 404 quando o funcionário ou cargo solicitado não existe.
- **Erro interno:** retorna o status HTTP 500 quando ocorre uma falha durante determinadas operações com o banco de dados.
- **Erros de conexão:** são exibidos no console quando ocorre algum problema na conexão com o MySQL.

As mensagens de resposta ajudam a identificar o resultado de cada operação e facilitam a identificação de possíveis problemas durante a utilização da API.

## 11. Considerações finais

O projeto reúne funcionalidades fundamentais para o gerenciamento de funcionários e cargos de uma empresa, utilizando conceitos de desenvolvimento back-end, APIs REST, integração com banco de dados e autenticação de usuários.

Sua estrutura permite compreender a comunicação entre o servidor e o banco de dados, além de demonstrar a aplicação prática das operações CRUD (Create, Read, Update e Delete) no desenvolvimento de sistemas.

O projeto também pode ser expandido futuramente com novas funcionalidades, como controle de permissões, autenticação por tokens e melhorias nos mecanismos de validação e segurança.