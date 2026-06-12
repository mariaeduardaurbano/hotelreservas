# 🏨 Sistema de Gerenciamento de Hotel

Projeto desenvolvido para gerenciamento de quartos e reservas de um hotel, utilizando HTML, CSS, JavaScript, Node.js, Express e Prisma.

## ✨ Funcionalidades

### 🛏️ Quartos
- ➕ Cadastrar quartos
- 📋 Listar quartos cadastrados
- ✏️ Atualizar informações de um quarto
- 🗑️ Excluir quartos
- 👀 Visualizar reservas vinculadas a cada quarto

### 📅 Reservas
- ➕ Cadastrar reservas
- 📋 Listar reservas de um quarto específico
- 🗑️ Excluir reservas
- 🔗 Relacionar reservas aos quartos

## 🛠️ Tecnologias Utilizadas

- 🌐 HTML5
- 🎨 CSS3
- ⚙️ JavaScript
- 🚀 Node.js
- 📡 Express
- 🗄️ Prisma ORM
- 💾 Banco de Dados Relacional

## 📂 Estrutura do Projeto

```text
├── frontend
│   ├── quartos.html
│   ├── reservas.html
│   ├── css
│   └── js
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── prisma
│   └── server.js
```

## 🗃️ Modelos do Banco de Dados

### 🛏️ Quarto

| Campo | Tipo |
|---------|---------|
| id | Int |
| numero | String |
| tipo | String |

### 📅 Reserva

| Campo | Tipo |
|---------|---------|
| id | Int |
| hospede | String |
| data_entrada | DateTime |
| data_saida | DateTime |
| quarto_id | Int |

## ▶️ Como Executar

### 1️⃣ Instale as dependências

```bash
npm install
```

### 2️⃣ Execute as migrations do Prisma

```bash
npx prisma migrate dev
```

### 3️⃣ Inicie o servidor

```bash
npm start
```

### 4️⃣ Abra o frontend no navegador

Acesse os arquivos HTML do projeto para utilizar o sistema.

## 🎯 Objetivo

Este projeto foi desenvolvido com fins acadêmicos para praticar operações CRUD, integração entre frontend e backend, e relacionamento entre entidades utilizando Prisma ORM.
