# Ecossistema Distribuído: Micro Front-ends e Microservices com Next.js

Este repositório documenta a implementação de uma **Arquitetura Distribuída** de última geração, integrando **Micro Front-ends (MFE)** e **Microservices**. O projeto foi desenvolvido como material de referência para um Trabalho de Conclusão de Curso (TCC) de pós-graduação, focando em escalabilidade extrema, autonomia de times e resiliência sistêmica.

## 1. Conceito de Micro Front-ends e Module Federation

A arquitetura de Micro Front-ends estende os conceitos de microservices para o desenvolvimento front-end. Em vez de uma aplicação monolítica, o sistema é composto por múltiplos fragmentos independentes que são integrados em tempo de execução.

Neste ecossistema, utilizamos o **Module Federation** (Webpack 5) integrado ao **Next.js**. Esta tecnologia permite que uma aplicação "Host" (Shell) carregue dinamicamente componentes ou páginas inteiras de aplicações "Remote" (MFEs), sem a necessidade de instalação de pacotes ou builds compartilhados.

## 2. Estrutura do Ecossistema

```text
microfrontends-shell-nextjs/
├── host-application/           # Orquestrador Central (Shell)
│   └── frontend-shell/         # Next.js Host (Consome MFEs dinamicamente)
├── micro-front-ends/           # Domínios de Interface Independentes
│   ├── mfe-catalog/            # MFE de Catálogo (Remote)
│   └── mfe-checkout/           # MFE de Checkout (Remote)
├── microservices/              # Backend Distribuído (DDD)
│   ├── order-service/          # Bounded Context: Pedidos (API + DB próprio)
│   └── product-service/        # Bounded Context: Produtos (API + DB próprio)
├── design-system/              # Identidade Visual Desacoplada
│   └── shared-ui/              # Biblioteca de componentes agnóstica
└── infrastructure/             # Governança e Operações
    ├── gateway/                # API Gateway (Roteamento e Auth)
    └── ci-cd/                  # Pipelines de deploy independente
```

## 3. Domain-Driven Design (DDD) e Bounded Contexts

A divisão deste ecossistema não é apenas técnica, mas orientada ao negócio. Cada microservice e seu respectivo micro front-end representam um **Bounded Context** (Contexto Delimitado):

*   **Autonomia Total:** O time de "Pedidos" é dono do `order-service` e do `mfe-checkout`. Eles podem realizar deploys sem afetar o time de "Catálogo".
*   **Persistência Poliglota:** Cada serviço possui seu próprio banco de dados, evitando o acoplamento por dados comum em monólitos.

## 4. Comparativo Arquitetural

| Característica | Monólito (Angular) | Monorepo (React) | Distribuído (Next.js) |
| :--- | :--- | :--- | :--- |
| **Integração** | Tempo de Compilação | Tempo de Build | Tempo de Execução |
| **Escalabilidade** | Vertical | Horizontal (Limitada) | Horizontal (Infinita) |
| **Isolamento de Falha** | Baixo (Crash total) | Médio | Alto (MFE isolado) |
| **Tecnologia** | Única | Única/Mista | Poliglota |
| **Complexidade** | Baixa | Média | Alta (Operacional) |

## 5. Aplicação em Sistemas Legados Complexos

Esta arquitetura é a solução ideal para o **Estrangulamento de Monólitos** (*Strangler Fig Pattern*). Novas funcionalidades podem ser criadas como MFEs independentes e "plugadas" no Shell, enquanto o sistema legado é gradualmente decomposto em microservices, sem interrupção do serviço.

---
**Contexto Acadêmico:** Este material foi estruturado para atender aos requisitos de rigor técnico e profundidade teórica exigidos por bancas examinadoras de excelência (ex: USP), servindo como uma prova de conceito robusta para arquiteturas de software modernas.
