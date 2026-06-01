# 🎓 Plataforma de Cursos Online

Sistema web para gerenciamento de cursos online desenvolvido com React, TypeScript e JSON Server.

## 📋 Sobre o Projeto

A aplicação permite o gerenciamento completo de uma plataforma de ensino, incluindo:

- Usuários
- Categorias
- Cursos
- Módulos
- Aulas
- Matrículas
- Progresso dos alunos
- Avaliações
- Trilhas de aprendizagem
- Certificados
- Planos de assinatura
- Pagamentos

---

## 🚀 Tecnologias Utilizadas

### Frontend
- React 19
- TypeScript
- Vite
- Bootstrap 5
- Bootstrap Icons
- React Router DOM
- Axios
- Zod

### Backend
- JSON Server

---

## 📦 Instalação

### Clonar o projeto

```bash
git clone https://github.com/Guilheme-collab/crud-react-plataforma-de-cursos.git
```

### Entrar na pasta

```bash
cd crud-react-plataforma-de-cursos/frontend
```

### Instalar dependências

```bash
npm install
```

---

## ▶️ Executando o Projeto

### Frontend

```bash
npm run dev
```

Aplicação disponível em:

```text
http://localhost:5173
```

### API JSON Server

```bash
npm run server
```

API disponível em:

```text
http://localhost:4000
```

---

## 📂 Estrutura do Projeto

```text
src/
│
├── components/
├── models/
├── services/
├── pages/
├── routers/
│
├── App.tsx
└── main.tsx
```

---

## 📚 Funcionalidades

### Gestão Acadêmica

- Cadastro de usuários
- Cadastro de categorias
- Cadastro de cursos
- Cadastro de módulos
- Cadastro de aulas

### Acompanhamento

- Matrículas
- Controle de progresso
- Avaliações
- Certificados

### Assinaturas

- Planos
- Assinaturas
- Pagamentos

---

## 🔗 Rotas da Aplicação

| Rota | Descrição |
|--------|------------|
| / | Página Inicial |
| /usuarios | Usuários |
| /categorias | Categorias |
| /cursos | Cursos |
| /modulos | Módulos |
| /aulas | Aulas |
| /matriculas | Matrículas |
| /progresso | Progresso |
| /avaliacoes | Avaliações |
| /trilhas | Trilhas |
| /trilhacursos | Trilhas-Cursos |
| /certificados | Certificados |
| /planos | Planos |
| /assinaturas | Assinaturas |
| /pagamentos | Pagamentos |

---

## ✨ Recursos Implementados

### Interface

- Bootstrap 5
- Layout responsivo
- Componentes reutilizáveis
- Navegação por rotas

### Validação

- Zod
- Mensagens em português

### Integração

- Axios
- JSON Server
- CRUD completo

### Experiência do Usuário

- Campos automáticos
- Validação em formulários
- Paginação
- Tabelas responsivas

---

## 📊 API REST

Exemplo de endpoints:

```http
GET    /usuarios
POST   /usuarios
PUT    /usuarios/:id
DELETE /usuarios/:id
```

O mesmo padrão é utilizado para todas as entidades do sistema.

---

## 🏫 Trabalho Acadêmico

Projeto desenvolvido para a disciplina **LAB03 – Desenvolvimento Web**.

---

## 👨‍💻 Autor

**Guilherme Ponciano Silva**

GitHub:
https://github.com/Guilheme-collab

Ano:
2026
