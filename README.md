# 🎓 Plataforma de Cursos Online - LAB03

Aplicação web completa para gerenciamento de cursos, matrículas, progresso de alunos e pagamentos. Desenvolvida em **React + TypeScript + Bootstrap 5** com consumo de API via **JSON Server**.

## 🚀 Tecnologias

- **Frontend:** React 19 + TypeScript
- **Estilos:** Bootstrap 5 + Bootstrap Icons
- **Roteamento:** React Router v7
- **Requisições:** Axios
- **Validação:** Zod
- **Build:** Vite
- **API:** JSON Server (fake REST API)

## 📦 Instalação

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/crud-react-plataforma-de-cursos.git
cd crud-react-plataforma-de-cursos/frontend

# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev      # Frontend em http://localhost:5173
npm run server   # API em http://localhost:4000
```

## 🏗️ Arquitetura do Projeto

```
frontend/src/
├── components/          # Componentes reutilizáveis
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   └── Navbar.tsx
├── models/              # Schemas de validação (Zod)
│   ├── usuario.model.ts
│   ├── curso.model.ts
│   ├── aula.model.ts
│   └── (9 arquivos total)
├── services/            # Camada de integração com API
│   ├── usuario.service.ts
│   ├── curso.service.ts
│   └── (14 serviços total)
├── pages/               # Páginas da aplicação
│   ├── UsuariosPages/
│   ├── CursosPages/
│   ├── ProgressoPages/
│   └── (16 páginas total)
├── routers/
│   └── app.routers.tsx  # Configuração de rotas
├── App.tsx
└── main.tsx
```

## 📚 Entidades Gerenciadas

### Core
- **Usuários** - Cadastro com email único e data automática
- **Categorias** - Organização de cursos
- **Cursos** - Com instrutor, categoria, nível e data de publicação

### Conteúdo
- **Módulos** - Agrupamento de aulas dentro de cursos
- **Aulas** - Conteúdo com tipo (vídeo, texto, quiz), duração e ordem

### Interação
- **Matrículas** - Inscrição de alunos em cursos
- **Progresso** - Rastreamento de aulas concluídas
- **Avaliações** - Notas e comentários dos cursos

### Curadoria
- **Trilhas** - Caminhos de aprendizado
- **Trilhas-Cursos** - Relacionamento entre trilhas e cursos
- **Certificados** - Emissão com código de verificação único

### Negócio
- **Planos** - Assinaturas com preço e duração
- **Assinaturas** - Ativação de planos por usuário
- **Pagamentos** - Registro de transações com método e ID de gateway

## 🔗 Rotas Disponíveis

| Rota | Descrição |
|------|-----------|
| `/` | Home |
| `/sobre` | Sobre a Plataforma |
| `/usuarios` | Gestão de Usuários |
| `/categorias` | Gestão de Categorias |
| `/cursos` | Gestão de Cursos |
| `/modulos` | Gestão de Módulos |
| `/aulas` | Gestão de Aulas |
| `/matriculas` | Gestão de Matrículas |
| `/progresso` | Controle de Progresso |
| `/avaliacoes` | Gestão de Avaliações |
| `/trilhas` | Gestão de Trilhas |
| `/trilhacursos` | Gestão de Trilhas-Cursos |
| `/certificados` | Gestão de Certificados |
| `/planos` | Gestão de Planos |
| `/assinaturas` | Gestão de Assinaturas |
| `/pagamentos` | Gestão de Pagamentos |

## ✨ Recursos Principais

### Formulários Inteligentes
- ✅ Validação com mensagens em português
- ✅ Campos auto-preenchidos (datas, IDs)
- ✅ Campos imutáveis (transactionId, codigo, datas de criação)
- ✅ Selects exibem nomes, não IDs

### Tabelas Dinâmicas
- ✅ Paginação integrada
- ✅ Lookup de nomes em tempo real
- ✅ Ações (Editar/Deletar) em cada linha
- ✅ Responsividade mobile

### Integração API
- ✅ CRUD completo (Create, Read, Update, Delete)
- ✅ Tratamento de erros
- ✅ Dados iniciais em db.json

## 🧪 Exemplos de Uso

### Criar um Curso
1. Navegue para `/cursos`
2. Preencha: Título, Descrição, Instrutor, Categoria, Nível, etc.
3. Campos automáticos: DataPublicacao (hoje, disabled)
4. Clique em "Salvar Registro"

### Matrícula e Progresso
1. Vá para `/matriculas` → registre matrícula
2. Marque progresso em `/progresso`
3. Gere certificado em `/certificados` (auto-gera código)
4. Veja código verificável

### Pagamento
1. Crie plano em `/planos`
2. Assine em `/assinaturas`
3. Registre pagamento em `/pagamentos`
4. ID da transação é auto-gerado (não editável)

## 📊 Banco de Dados

API usa **JSON Server** com arquivo `db.json`:

```bash
npm run server  # Inicia em http://localhost:4000
```

Endpoints RESTful disponíveis:
```
GET    /usuarios              # Listar
POST   /usuarios              # Criar
PUT    /usuarios/:id          # Atualizar
DELETE /usuarios/:id          # Deletar
(Mesmo padrão para 14 entidades)
```

## 🎨 Componentes Bootstrap

- **Grid System:** Layouts responsivos
- **Cards:** Formulários e seções
- **Tables:** Listas com paginação
- **Forms:** Inputs, Selects validados
- **Buttons:** Primários, secundários, com ícones
- **Icons:** Bootstrap Icons integrados

## ✅ Critérios de Avaliação

- ✅ **Design e Usabilidade:** Bootstrap 5 em todos os componentes
- ✅ **Estrutura:** Components, Models, Services, Pages
- ✅ **Roteamento:** React Router com 16 rotas
- ✅ **Consumo API:** JSON Server com Axios
- ✅ **TypeScript:** Tipagem completa
- ✅ **Validação:** Zod com mensagens PT-BR
- ✅ **UX:** Campos auto-preenchidos, disabled quando necessário

## 🐛 Troubleshooting

**Porta 4000 em uso?**
```bash
# Encontrar processo
netstat -ano | findstr :4000

# Matar processo (Windows)
taskkill /PID <PID> /F
```

**Dependências não instaladas?**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📝 Licença

Este projeto foi desenvolvido como trabalho acadêmico para LAB03.

## 👨‍💻 Autor

Seu Nome - 2026

---

**Última atualização:** 01/06/2026
