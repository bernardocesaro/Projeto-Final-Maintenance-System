# Sistema Web de Controle de Manutenção de Equipamentos

Sistema web interno desenvolvido para informatizar e centralizar o controle de ativos e manutenções de uma empresa, substituindo planilhas eletrônicas e registros manuais por uma plataforma estruturada com indicadores em tempo real, histórico de serviços e controle de acesso por perfil.

## Links da Aplicação

* **Repositório GitHub:** [https://github.com/bernardocesaro/Projeto-Final-Maintenance-System](https://github.com/bernardocesaro/Projeto-Final-Maintenance-System)
* **Front-end (Firebase Hosting):** [https://proj-final-maintenance-system.web.app](https://proj-final-maintenance-system.web.app)
* **API Back-end (Render):** [https://projeto-final-maintenance-system.onrender.com](https://projeto-final-maintenance-system.onrender.com)

---

## Funcionalidades

* **Autenticação e Controle de Permissões:** Login com e-mail e senha via Firebase Authentication, proteção de rotas e controle de acesso diferenciado para perfis de **Administrador** e **Técnico**.
* **Dashboard Gerencial:** Indicadores dinâmicos obtidos diretamente do banco de dados (equipamentos ativos, equipamentos em manutenção e manutenções preventivas).
* **Gerenciamento de Equipamentos:** Cadastro, edição, exclusão, listagem, pesquisa e upload de imagens armazenadas no Supabase Storage.
* **Gerenciamento de Categorias e Locais:** CRUD completo com preenchimento automático de endereço a partir do CEP utilizando a API **ViaCEP**.
* **Gerenciamento de Técnicos e Usuários:** Cadastro e manutenção de técnicos especializados e gerenciamento de usuários do sistema.
* **Ordens de Serviço e Histórico:** Abertura, atualização de status, conclusão de manutenções e consulta ao histórico completo de serviços por equipamento.

---

## Tecnologias Utilizadas

**Front-end**
* HTML5, CSS3 e JavaScript (ES6+)
* Bootstrap 5
* Firebase Authentication & Firebase Hosting
* API ViaCEP

**Back-end & Banco de Dados**
* Node.js e Express (v5)
* PostgreSQL (Supabase)
* Prisma ORM
* Firebase Admin SDK
* Supabase Storage
* Render (Deploy da API)

---

## Estrutura do Projeto

```text
Projeto-Final-Maintenance-System/
│
├── backend/
│   ├── prisma/            # Schema do banco de dados e migrations
│   ├── src/
│   │   ├── config/        # Configurações de serviços externos (Firebase Admin, Supabase)
│   │   ├── controllers/   # Controle das requisições e respostas HTTP
│   │   ├── database/      # Instância e conexão do Prisma Client
│   │   ├── middleware/    # Autenticação, validação de permissões e tratamento de erros
│   │   ├── models/        # Modelos e regras de validação de dados
│   │   ├── routes/        # Definição das rotas da API REST
│   │   └── services/      # Regras de negócio e operações no banco de dados
│   ├── app.js             # Configuração principal do Express e middlewares
│   ├── server.js          # Inicialização do servidor HTTP
│   └── package.json       # Dependências e scripts do back-end
│
├── frontend/
│   ├── css/               # Estilização customizada
│   ├── images/            # Recursos visuais estáticos
│   ├── js/
│   │   ├── components/    # Componentes reutilizáveis de interface (navbar, modais, etc.)
│   │   ├── firebase/      # Inicialização e controle de autenticação no cliente
│   │   ├── services/      # Comunicação HTTP com a API REST
│   │   ├── views/         # Manipulação do DOM e lógica das telas
│   │   └── api.js         # Configuração base das requisições para o back-end
│   ├── pages/             # Páginas HTML dos módulos (category, dashboard, equipment, location, serviceOrder, technician, user)
│   └── index.html         # Página inicial / Login
│
└── README.md
```

---

## Instruções de Execução Local

### Pré-requisitos
* **Node.js** (v20 ou superior) e **npm**
* Conta e banco **PostgreSQL** configurados no **Supabase**
* Projeto configurado no **Firebase** (Authentication e Hosting)

### 1. Clonar o repositório
```bash
git clone [https://github.com/bernardocesaro/Projeto-Final-Maintenance-System.git](https://github.com/bernardocesaro/Projeto-Final-Maintenance-System.git)
cd Projeto-Final-Maintenance-System
```

### 2. Configurar e iniciar o Back-end
```bash
cd backend
npm install
```

Crie um arquivo `.env` na raiz da pasta `backend/` com as seguintes variáveis de ambiente:
```env
DATABASE_URL="postgresql://usuario:senha@host:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://usuario:senha@host:5432/postgres"
FIREBASE_SERVICE_ACCOUNT='{"type":"service_account", ...}'
```

Gere o cliente do Prisma, aplique as migrations e inicie o servidor em modo de desenvolvimento:
```bash
npx prisma generate
npx prisma migrate deploy
npm run dev
```
*O servidor será iniciado localmente (padrão `http://localhost:3000`). Para produção, utilize `npm start`.*

### 3. Executar o Front-end
1. Verifique se `frontend/js/api.js` está apontando para o endereço da sua API local (`http://localhost:3000`) ou para a API publicada no Render (`https://projeto-final-maintenance-system.onrender.com`).
2. Abra a pasta `frontend/` com uma extensão de servidor local (como o **Live Server** no VS Code) ou via Firebase CLI:
```bash
cd frontend
firebase serve
```

---

## Autor

* **Bernardo Cesaro** — [GitHub](https://github.com/bernardocesaro)
