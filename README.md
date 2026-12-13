# Sistema Web de Controle de Manutenção de Equipamentos

Sistema web interno desenvolvido para informatizar e centralizar o controle de ativos e manutenções de uma empresa, substituindo planilhas eletrônicas e registros manuais por uma plataforma estruturada com indicadores, histórico de serviços e controle de acesso.

## Links da Aplicação

* **Front-end (Firebase Hosting):** [https://proj-final-maintenance-system.web.app](https://proj-final-maintenance-system.web.app)
* **API Back-end (Render):** [https://seu-backend.onrender.com](https://seu-backend.onrender.com)

---

## Funcionalidades

* **Autenticação e Controle de Acesso:** Login com e-mail e senha via Firebase Authentication, proteção de rotas e perfis de acesso distintos (**Administrador** e **Técnico**).
* **Dashboard Gerencial:** Indicadores em tempo real de equipamentos ativos, equipamentos em manutenção e manutenções preventivas.
* **Gerenciamento de Equipamentos:** Cadastro, edição, exclusão, listagem, pesquisa e upload de fotos via Supabase Storage.
* **Gerenciamento de Categorias e Locais:** CRUD completo com preenchimento automático de endereço via integração com a API **ViaCEP**.
* **Gerenciamento de Técnicos:** Cadastro e controle de especialistas responsáveis pelos atendimentos.
* **Ordens de Serviço e Histórico:** Abertura, atualização de status, conclusão de manutenções e consulta do histórico por equipamento.

---

## Tecnologias Utilizadas

**Front-end**
* HTML5, CSS3 e JavaScript (ES6+)
* Bootstrap 5
* Firebase Authentication & Firebase Hosting
* API ViaCEP

**Back-end & Banco de Dados**
* Node.js e Express
* PostgreSQL (Supabase)
* Prisma ORM
* Supabase Storage
* Render (Deploy da API)

---

## Estrutura do Projeto

```text
├── frontend/
│   ├── css/           # Estilização customizada
│   ├── js/            # Lógica de negócio, serviços de API e renderização de views
│   ├── images/        # Recursos visuais estáticos
│   ├── pages/         # Páginas HTML dos módulos (formulários e listagens)
│   └── index.html     # Tela inicial / Dashboard
│
├── backend/
│   ├── controllers/   # Controle das requisições e respostas HTTP
│   ├── routes/        # Definição das rotas da API REST
│   ├── services/      # Regras de negócio e comunicação com o banco
│   ├── models/        # Modelos e validações de dados
│   ├── prisma/        # Schema do banco de dados e migrations
│   ├── middleware/    # Autenticação, permissões e tratamento de erros
│   └── app.js         # Configuração principal do servidor Express
│
├── docs/              # Documentação complementar (coleções Postman, diagramas)
└── README.md
