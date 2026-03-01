# 🧪 Desafio QA — Testes Automatizados com Cypress

## 📋 Pré-requisitos

Antes de começar, você precisará instalar as seguintes ferramentas:

### 1. Node.js e npm

O Cypress requer o **Node.js** instalado na sua máquina.

- Acesse: [https://nodejs.org/](https://nodejs.org/)
- Baixe a versão **LTS** (recomendada para a maioria dos usuários)
- Siga o instalador para o seu sistema operacional (Windows, macOS ou Linux)

Para verificar se a instalação foi bem-sucedida, abra o terminal e execute:

```bash
node -v
npm -v
```

Você deverá ver as versões instaladas, por exemplo:
```
v18.17.0
9.6.7
```

### 2. Git

O Git é necessário para clonar (baixar) o repositório.

- Acesse: [https://git-scm.com/downloads](https://git-scm.com/downloads)
- Baixe e instale a versão para o seu sistema operacional

Para verificar a instalação:

```bash
git --version
```

---

## 🚀 Passo a Passo para Rodar os Testes

### 1. Clone o repositório

Abra o terminal (Prompt de Comando, PowerShell ou Terminal do Mac/Linux) e execute:

```bash
git clone https://github.com/ferreiramariana/desafio-qa.git
```

### 2. Acesse a pasta do projeto

```bash
cd desafio-qa
```

### 3. Instale as dependências

Este comando irá baixar o Cypress e todas as outras dependências necessárias:

```bash
npm install
```

> ⏳ Aguarde a instalação. Pode demorar alguns minutos na primeira vez, pois o Cypress é baixado automaticamente.

---

## ▶️ Executando os Testes

Você tem duas opções para rodar os testes:

### Opção 1 — Interface Gráfica

Abre o Cypress com uma interface visual onde você pode ver os testes sendo executados em tempo real:

```bash
npx cypress open
```

1. Uma janela do Cypress será aberta
2. Selecione **E2E Testing**
3. Escolha o navegador de sua preferência (Chrome, Firefox, etc.)
4. Clique no arquivo de teste que deseja executar

### Opção 2 — Modo Headless (linha de comando, sem abrir o navegador)

Executa todos os testes diretamente no terminal, sem abrir interface gráfica:

```bash
npx cypress run
```
---

## 📁 Estrutura do Projeto

```
desafio-qa/
├── cypress/
│   ├── e2e/          # Arquivos com os casos de teste
│   ├── pages/        # Page Objects — abstração das páginas testadas
│   └── support/      # Configurações e comandos customizados
├── cypress.config.js # Configurações do Cypress
├── package.json      # Dependências e scripts do projeto
└── README.md         # Este arquivo
