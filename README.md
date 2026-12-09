# ⚡ NEXUS Optimizer

**Otimização, desempenho e controle do seu Windows.**

O NEXUS Optimizer é um software de otimização para Windows desenvolvido com foco em desempenho, personalização e facilidade de uso.

O objetivo é oferecer ferramentas para que os usuários possam analisar, configurar e otimizar seus computadores de acordo com suas necessidades.

> 🚧 **Status:** Em desenvolvimento. Algumas funcionalidades descritas neste README ainda são planejadas e não estão disponíveis.

---

## 🎯 Objetivos do projeto

- Melhorar o desempenho do Windows.
- Oferecer otimizações voltadas para jogos.
- Permitir o controle de configurações do sistema.
- Identificar informações de hardware.
- Oferecer uma interface moderna e intuitiva.
- Disponibilizar diferentes níveis de acesso por assinatura.

## 💎 Planos

O NEXUS contará com três planos:

| Plano | Descrição |
|---|---|
| Free | Acesso limitado às otimizações básicas. |
| Pro | Mais opções de personalização e otimização. |
| Plus | Acesso ampliado às funcionalidades do software. |

Os limites e benefícios de cada plano serão definidos durante o desenvolvimento.

## 🛠️ Tecnologias

### Interface
- React
- TypeScript
- CSS
- Vite

### Tecnologias planejadas
- Tauri 2 — aplicação desktop para Windows.
- Rust — integração com recursos nativos do Windows.
- Supabase — autenticação e banco de dados.
- Cloudflare Workers — API e lógica do servidor.

## 📋 Funcionalidades planejadas

- [ ] Dashboard principal.
- [ ] Identificação de hardware.
- [ ] Análise do computador.
- [ ] Otimizações do Windows.
- [ ] Otimizações para jogos.
- [ ] Limpeza de arquivos desnecessários.
- [ ] Gerenciamento de licença.
- [ ] Sistema de planos Free, Pro e Plus.
- [ ] Autenticação de usuários.
- [ ] Painel de moderadores.
- [ ] Sistema de whitelist.
- [ ] Integração com o Discord.

## 🚀 Executando o projeto

### Pré-requisitos

- Node.js
- npm
- Visual Studio Code (recomendado)

### Instalação

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta:

```bash
cd optimizer
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite disponibilizará um endereço local para acessar a interface.

## 📁 Estrutura do projeto

```text
optimizer/
├── public/
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.ts
```

## 🔐 Segurança

O projeto pretende utilizar autenticação e validação de permissões no servidor.

Chaves privadas, credenciais administrativas e segredos de API não devem ser armazenados no código público ou no aplicativo distribuído.

## 🗺️ Roadmap

1. Construção da interface.
2. Desenvolvimento do dashboard.
3. Implementação da identificação de hardware.
4. Desenvolvimento das ferramentas de otimização.
5. Integração com o backend.
6. Implementação dos planos e licenças.
7. Criação do painel administrativo.
8. Testes e lançamento.

---

## 📌 Contribuição

Contribuições, sugestões e melhorias são bem-vindas.

Antes de enviar alterações, procure manter o código organizado e documentar funcionalidades novas.

---

**NEXUS Optimizer**

*Your PC. Your Performance. Your Control.*