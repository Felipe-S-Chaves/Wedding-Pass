# 💍 Wedding Pass

Sistema web para gerenciamento de convidados de casamento, permitindo o cadastro de convidados, controle de mesas, realização de check-in e acompanhamento de estatísticas em tempo real.

---

## 📋 Sobre o projeto

O Wedding Pass foi desenvolvido para facilitar a organização de eventos, oferecendo uma plataforma simples e intuitiva para controlar a lista de convidados.

A aplicação possui autenticação com JWT, controle de permissões, gerenciamento de convidados e dashboard com informações do evento.

---

# ✨ Funcionalidades

## 🔐 Autenticação

- Login com e-mail e senha
- Autenticação utilizando JSON Web Token (JWT)
- Controle de permissões por usuário
- Rotas protegidas

---

## 👥 Gerenciamento de convidados

- Cadastro de convidados
- Edição de convidados
- Exclusão de convidados
- Busca por nome
- Busca por CPF
- Busca por e-mail

---

## 🍽 Controle de mesas

- Associação de convidados às mesas
- Limite máximo de 10 convidados por mesa
- Validação automática para impedir mesas lotadas

---

## ✅ Check-in

- Registro da chegada do convidado
- Impede check-in duplicado
- Atualização em tempo real

---

## 📊 Dashboard

Exibe indicadores do evento, como:

- Total de convidados
- Total de convidados presentes
- Total de convidados ausentes
- Quantidade de mesas
- Taxa de presença

---

# 🛠 Tecnologias utilizadas

## Backend

- Node.js
- Express
- MySQL
- JWT
- bcrypt
- CORS

## Front-end

- HTML5
- CSS3
- JavaScript

## Banco de dados

- MySQL

---

# 📁 Estrutura do projeto

```
wedding-pass
│
├── database
│   ├── schema.sql
│   └── seed.sql
│
├── src
│   ├── config
│   │   ├── database.js
│   │   └── jwt.js
│   │
│   ├── controllers
│   │   ├── AuthController.js
│   │   ├── DashboardController.js
│   │   └── GuestController.js
│   │
│   ├── middlewares
│   │   ├── auth.js
│   │   ├── error.js
│   │   └── role.js
│   │
│   ├── routes
│   │   ├── auth.routes.js
│   │   ├── dashboard.routes.js
│   │   └── guest.routes.js
│   │
│   ├── services
│   │   ├── AuthService.js
│   │   ├── DashboardService.js
│   │   └── GuestService.js
│   │
│   ├── utils
│   │   ├── cpf.js
│   │   └── response.js
│   │
│   ├── public
│   │   ├── html
│   │   ├── css
│   │   └── js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
└── README.md
```

---

# ⚙️ Configuração do projeto

## 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/wedding-pass.git
```

Entre na pasta:

```bash
cd wedding-pass
```

---

## 2. Instale as dependências

```bash
npm install
```

---

## 3. Configure o banco de dados

Crie um banco MySQL.

Execute:

```
database/schema.sql
```

Caso deseje dados de exemplo:

```
database/seed.sql
```

---

## 4. Configure o arquivo `.env`

Exemplo:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=wedding_pass

JWT_SECRET=sua_chave_super_secreta

PORT=3000
```

---

## 5. Execute o projeto

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm start
```

---

# 🌐 Acessando a aplicação

Após iniciar o servidor:

```
http://localhost:3000
```

---

# 🔐 Autenticação

Após realizar login, a API retorna um token JWT.

O token deve ser enviado nas requisições protegidas:

```
Authorization: Bearer TOKEN
```

---

# 📌 Principais rotas

## Autenticação

| Método | Rota | Descrição |
|---------|------|-----------|
| POST | /login | Login |

---

## Convidados

| Método | Rota | Descrição |
|---------|------|-----------|
| GET | /guests | Lista convidados |
| GET | /guests/:id | Busca convidado |
| POST | /guests | Cadastro |
| PUT | /guests/:id | Atualização |
| DELETE | /guests/:id | Exclusão |

---

## Dashboard

| Método | Rota |
|---------|------|
| GET | /dashboard |

---

# 🔒 Regras de negócio

- CPF deve ser único.
- E-mail deve ser único.
- Não é permitido cadastrar convidados duplicados.
- Cada mesa suporta no máximo **10 convidados**.
- O check-in só pode ser realizado uma vez por convidado.
- Apenas usuários autenticados podem acessar as rotas protegidas.

---

# 🧱 Arquitetura

O projeto segue uma arquitetura em camadas.

```
Cliente
     │
     ▼
Routes
     │
     ▼
Controllers
     │
     ▼
Services
     │
     ▼
Banco de Dados
```

### Controllers

Recebem as requisições HTTP.

### Services

Implementam as regras de negócio.

### Middlewares

Responsáveis por:

- autenticação
- autorização
- tratamento de erros

### Config

Centraliza configurações do projeto.

### Utils

Funções reutilizáveis.

---

# 📷 Telas

- Login
- Dashboard
- Gerenciamento de convidados
- Check-in

---

# 🚀 Melhorias futuras

- Upload de foto dos convidados
- QR Code para check-in
- Convites digitais
- Relatórios em PDF
- Exportação para Excel
- Histórico de check-ins
- Recuperação de senha
- Envio de e-mails automáticos
- Dashboard com gráficos

---

# 👨‍💻 Desenvolvedor

Projeto desenvolvido como solução para gerenciamento de convidados de eventos e casamentos.

---

# 📄 Licença

Este projeto é destinado para fins educacionais e demonstração de conhecimentos em desenvolvimento web.