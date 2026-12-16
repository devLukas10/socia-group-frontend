# SociaGroup Frontend

Aplicação front-end para descoberta, organização e divulgação de grupos de redes sociais, atualmente **em desenvolvimento ativo**.

---

## 🛠️ Stack & Tecnologias
- **Front-end:** React / Next.js, TypeScript / JavaScript
- **Estilização & UI:** Tailwind CSS, componentes modulares e ícones
- **Dados / Serviços:** Integração com API / serviços de autenticação e persistência *(ajustar conforme o código)*

---

## 🏗️ Arquitetura e Decisões Técnicas
- **Componentização e Reuso:** Separação de interface, componentes reutilizáveis, modais/fluxos de cadastro e tipagens.
- **Experiência do Usuário:** Alternância de temas, validação de links/formulários, filtragem/descoberta de grupos e feedbacks de carregamento/erro.
- **Evolução Incremental:** Estrutura preparada para receber métricas, moderação e novas camadas sem reescrever o core.

---

## 📁 Estrutura de Pastas
```text
socia-group-frontend/
├── public/           # Arquivos estáticos e ícones
├── src/
│   ├── components/   # Componentes de interface e formulários
│   ├── pages/        # Páginas ou rotas da aplicação (ou app/)
│   ├── services/     # Chamadas externas, autenticação e integrações
│   ├── types/        # Tipagens e contratos de dados
│   └── utils/        # Funções auxiliares e validações
├── package.json
└── README.md

⚙️ Como Executar Localmente
Pré-requisitos

    Node.js (v18+)

    Gerenciador de pacotes (npm, yarn ou pnpm)

Passo a passo
Bash

# 1. Clone o repositório
git clone [https://github.com/devLukas10/socia-group-frontend.git](https://github.com/devLukas10/socia-group-frontend.git)

# 2. Acesse o diretório do projeto
cd socia-group-frontend

# 3. Instale as dependências
npm install

# 4. Configure as variáveis de ambiente (se aplicável)
cp .env.example .env

# 5. Inicie em desenvolvimento
npm run dev
