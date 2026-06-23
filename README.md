# FinanceTracker

> Aplicativo de finanças pessoais **offline-first** para Android e iOS — controle de transações, fluxo de caixa e gastos por categoria, construído com React Native + TypeScript sobre uma base de Clean Architecture.

[![CI](https://github.com/ThQMS/Fintrack-Mobile/actions/workflows/ci.yml/badge.svg)](https://github.com/ThQMS/Fintrack-Mobile/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-green.svg)](LICENSE)
![React Native](https://img.shields.io/badge/React%20Native-0.86-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6)
![Plataformas](https://img.shields.io/badge/Plataformas-Android%20%7C%20iOS-555)

## Índice

- [Visão geral](#visão-geral)
- [Principais recursos](#principais-recursos)
- [Screenshots](#screenshots)
- [Stack e bibliotecas](#stack-e-bibliotecas)
- [Arquitetura](#arquitetura)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Começando](#começando)
- [Scripts disponíveis](#scripts-disponíveis)
- [Testes e qualidade](#testes-e-qualidade)
- [Decisões de projeto](#decisões-de-projeto)
- [Roadmap](#roadmap)
- [Como contribuir](#como-contribuir)
- [Licença](#licença)

## Visão geral

O **FinanceTracker** permite registrar receitas e despesas e enxergar
imediatamente para onde o dinheiro vai — resumos mensais, tendências de fluxo de
caixa e distribuição por categoria.

Ele é **offline-first**: cada transação é persistida localmente (SQLite) e
reconciliada com o backend quando a conexão volta, de modo que a interface nunca
fica travada esperando a rede. Todo o domínio é modelado com um padrão
`Result<T, Failure>` (sem exceções espalhadas) e os valores monetários são
guardados em **centavos inteiros**, eliminando bugs clássicos de ponto
flutuante.

## Principais recursos

- 🔐 **Autenticação** — telas de login e cadastro, com credenciais guardadas em
  armazenamento seguro do dispositivo (Keychain / Keystore).
- 💸 **Transações** — criação offline com persistência local otimista, listagem
  com busca, filtros e categorias.
- 📊 **Dashboard** — saldo atual, gráfico de fluxo de caixa, distribuição por
  categoria e transações recentes.
- 📈 **Relatórios** — relatório por período e gráfico de pizza por categoria.
- 💰 **Dinheiro sem erro de arredondamento** — _value object_ `Money` em centavos
  inteiros.
- 🌐 **Sincronização** — fluxo de dados local + remoto pronto para um backend
  companheiro.

## Screenshots

> _Adicione aqui prints reais ou um GIF curto de demonstração assim que a UI
> estiver rodando._
>
> | Dashboard       | Transações         | Relatórios    |
> | --------------- | ------------------ | ------------- |
> | _dashboard.png_ | _transactions.png_ | _reports.png_ |

## Stack e bibliotecas

| Categoria      | Tecnologia                                  |
| -------------- | ------------------------------------------- |
| Core           | React Native 0.86, React 19, TypeScript 5.8 |
| Navegação      | React Navigation (bottom tabs)              |
| Estado / dados | TanStack React Query, Zustand               |
| Banco local    | `@op-engineering/op-sqlite`                 |
| Rede           | Axios                                       |
| Armazenamento  | React Native Keychain, AsyncStorage         |
| Gráficos       | victory-native (Skia)                       |
| Validação      | Zod                                         |
| Datas          | date-fns                                    |
| Testes         | Jest, React Native Testing Library, MSW     |
| Qualidade      | ESLint, Prettier, TypeScript estrito        |

## Arquitetura

O app segue **Clean Architecture**. Cada _feature_ é dividida em três camadas:
`domain` (entidades, _value objects_, casos de uso), `data` (datasources,
repositórios) e `presentation` (telas, hooks, componentes).

```mermaid
flowchart LR
    UI[Apresentação<br/>telas · hooks] --> UC[Domínio<br/>casos de uso]
    UC --> REPO[Repositório<br/>interface]
    REPO --> RImpl[Dados<br/>implementação]
    RImpl --> LOCAL[(Local<br/>op-sqlite)]
    RImpl --> REMOTE[Remoto<br/>API axios]
```

As entidades e casos de uso retornam `Result<T, Failure>` em vez de lançar
exceções. Os hooks de apresentação são a ponte entre a UI e o domínio e
convertem falhas em erros do React Query.

Documentação detalhada em [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md),
[docs/MONEY_HANDLING.md](docs/MONEY_HANDLING.md) e
[docs/OFFLINE_STRATEGY.md](docs/OFFLINE_STRATEGY.md).

## Estrutura de pastas

```text
src/
├── core/            # infraestrutura: banco, rede, DI, erros, tipos
├── features/
│   ├── auth/        # autenticação (domain · data · presentation)
│   ├── transactions/# transações (criação, listagem, filtros)
│   ├── dashboard/   # painel com saldo, fluxo de caixa e categorias
│   └── reports/     # relatórios por período e por categoria
└── shared/          # componentes, hooks, tema e utilitários reutilizáveis
```

## Começando

Requer **Node.js >= 22.11.0**.

```sh
git clone https://github.com/ThQMS/Fintrack-Mobile.git
cd Fintrack-Mobile
npm install
npm start          # inicia o bundler Metro
```

### Android

```sh
npm run android
```

### iOS

```sh
bundle install
bundle exec pod install
npm run ios
```

## Scripts disponíveis

| Script                 | O que faz                     |
| ---------------------- | ----------------------------- |
| `npm start`            | Inicia o bundler Metro        |
| `npm run android`      | Compila e roda no Android     |
| `npm run ios`          | Compila e roda no iOS         |
| `npm run lint`         | Análise estática com ESLint   |
| `npm run typecheck`    | Verificação de tipos (`tsc`)  |
| `npm run format`       | Formata o código com Prettier |
| `npm run format:check` | Verifica a formatação         |
| `npm test`             | Roda a suíte de testes (Jest) |

## Testes e qualidade

Os quatro portões abaixo rodam em cada _push_ e _pull request_ via
[GitHub Actions](.github/workflows/ci.yml) e precisam ficar verdes:

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
```

Os testes de domínio e de casos de uso ficam em `__tests__/domain` e
`__tests__/use-cases`. Os testes de componentes usam a React Native Testing
Library, e o MSW está configurado em `__tests__/msw` para testes de hooks no
estilo de integração.

## Decisões de projeto

- **Dinheiro em centavos inteiros.** Toda quantia é um `Money` baseado em `number`
  de centavos — nada de `float` para representar reais. Veja
  [docs/MONEY_HANDLING.md](docs/MONEY_HANDLING.md).
- **`Result` em vez de exceções.** O domínio nunca lança; retorna
  `ok(valor)` ou `err(falha)`, tornando os fluxos de erro explícitos e testáveis.
- **Offline-first.** A escrita acontece primeiro no SQLite local e só depois
  sincroniza com o remoto. Veja [docs/OFFLINE_STRATEGY.md](docs/OFFLINE_STRATEGY.md).

## Roadmap

- [ ] Sincronização bidirecional completa com o backend
- [ ] Gestão de múltiplas contas / carteiras
- [ ] Orçamentos e metas por categoria
- [ ] Exportação de relatórios (CSV / PDF)
- [ ] Suporte a múltiplas moedas

## Como contribuir

Contribuições são bem-vindas! Leia o [CONTRIBUTING.md](CONTRIBUTING.md) e o nosso
[Código de Conduta](CODE_OF_CONDUCT.md) antes de abrir um _pull request_. Para
reportar uma vulnerabilidade, veja o [SECURITY.md](SECURITY.md).

## Licença

Distribuído sob a Licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.
