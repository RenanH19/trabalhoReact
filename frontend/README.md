# Sistema de Cadeia de Custódia (Art. 158-B, VII do CPP)

Este projeto é um sistema web Full Stack desenvolvido para gerenciar o acautelamento de vestígios criminais, cumprindo rigorosamente as exigências legais do Art. 158-B, Inciso VII do Código de Processo Penal brasileiro.

**Desenvolvido por:** Renan

## 🛠️ Tecnologias e Arquitetura

O projeto foi estruturado seguindo boas práticas de mercado (MVC):

- **Frontend:** React (Vite), React Router Dom, Axios. 
- **Backend:** Node.js, Express, Cors, MySQL2. 
- **Banco de Dados:** MySQL.

## ⚙️ Pré-requisitos

- Node.js (versão 16 ou superior)
- MySQL Server (rodando na porta padrão 3306)

---

## 🚀 Passo a Passo para Execução

### 1. Banco de Dados (MySQL)
1. Abra o seu gerenciador de banco de dados (MySQL Workbench, etc).
2. Importe o arquivo `cadeia_custodia_dump.sql` (fornecido na entrega, no formato *Self-Contained File*).
3. Este script criará o banco de dados `cadeia_custodia`, a tabela `recebimento_vestigios` e já fará a inserção prévia de dados reais (Seed Data).

### 2. Configuração e Execução do Backend (API)
1. Abra um terminal e navegue até a pasta do servidor:
   cd backend
2. Instale as dependências:
   npm install
3. Inicie o servidor:
   node server.js
*(O servidor rodará em http://localhost:3000)*

### 3. Configuração e Execução do Frontend (Interface)
1. Abra um **novo** terminal e navegue até a pasta da interface:
   cd frontend
2. Instale as dependências:
   npm install
3. Crie um arquivo chamado `.env` na raiz da pasta `frontend` e adicione:
   VITE_API_URL=http://localhost:3000
4. Inicie o servidor React:
   npm run dev
5. Acesse o link gerado no terminal (geralmente http://localhost:5173).

---

## 📋 Funcionalidades Implementadas (CRUD)
- **Create:** Registro formal do vestígio.
- **Read:** Listagem geral e visualização detalhada de um único registro.
- **Delete:** Exclusão de registros com Modal de segurança.

---
**Nota de Avaliação:** O link para o vídeo de apresentação do sistema funcionando encontra-se anexado na plataforma AVA.