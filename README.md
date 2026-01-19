# Evolução das Arquiteturas de Software Front-end: do Monólito aos Micro Front-ends


Este repositório é o ecossistema de referência para a análise comparativa de três paradigmas arquiteturais: **Monólito**, **Monorepo** e **Arquitetura Distribuída** (Micro Front-ends e Microservices).  
O objetivo é demonstrar a viabilidade técnica da modernização de sistemas legados, mitigando riscos de acoplamento e potencializando a escalabilidade organizacional.

---

## 1. Monólito Integrado: O Ponto de Partida (Angular)

O **modelo monolítico** é caracterizado pela unidade de implantação (*unit of deployment*). Embora facilite a consistência inicial, torna-se um gargalo conforme a complexidade cresce.

### Características e Limitações (`frontend-monolith-angular`)
- **Acoplamento Físico e Temporal**: Todas as camadas (UI, Business, Data) compartilham o mesmo ciclo de vida. Um erro na lógica de persistência pode inviabilizar a interface.
- **Escalabilidade Ineficiente**: A aplicação deve ser replicada por inteiro, mesmo que apenas um módulo sofra alta carga, gerando desperdício de recursos computacionais.
- **Barreira à Inovação**: O “aprisionamento tecnológico” impede a adoção progressiva de novos frameworks ou versões sem uma refatoração total.

> "O monólito impõe um alto custo de coordenação, onde múltiplos times dependem de uma única pipeline de CI/CD, resultando em filas de deploy e conflitos de integração."

---

## 2. Monorepo: Governança e Reuso em Escala (React.js)

O **Monorepo** não é uma arquitetura de execução, mas uma estratégia de gestão de código. Atua como uma ponte entre a desordem do monólito e a fragmentação dos microserviços.

### Diferenciais Técnicos (`frontend-monorepo-react`)
- **Workspaces e Build Incremental**: Ferramentas como Turborepo garantem que apenas o código alterado seja testado e compilado, otimizando o lead time.
- **Single Source of Truth (SSOT)**: `ui-design-system` e `shared-domain` garantem propagação instantânea de mudanças em regras de negócio ou identidade visual para todos os apps internos.
- **Mitigação do Débito Técnico**: Facilita refatorações atômicas, onde alterações em bibliotecas e sua implementação nos apps ocorrem no mesmo PR.

> "A transição para Monorepo reduz a carga cognitiva ao padronizar o tooling, mas mantém o acoplamento no momento do deploy."

---

## 3. Arquitetura Distribuída: Micro Front-ends e Resiliência (Next.js & DDD)

Inspirada no sucesso dos microserviços no backend, esta camada aplica os princípios de **Isolamento de Domínio** à interface do usuário, utilizando **Module Federation** como motor de integração.

### Pilares da Solução (`microfrontends-shell-nextjs`)
- **Module Federation (Runtime Integration)**: MFEs são carregados em tempo de execução, permitindo deploys independentes sem impactar outros micro-apps.
- **Bounded Contexts (DDD)**: Cada micro-app reflete um subdomínio de negócio, reduzindo o *Blast Radius* de falhas técnicas.
- **Strangler Fig Pattern**: Novas funcionalidades são criadas como MFEs enquanto o monólito é desativado gradualmente.
- **Performance com Next.js**: Uso de SSR e ISR para garantir que a decomposição em micro-apps não degrade SEO ou UX.

---

## 4. Matriz de Comparação Arquitetural

| Dimensão Técnica             | Monólito             | Monorepo             | Micro Front-ends         |
|-------------------------------|-------------------|-------------------|-----------------------|
| **Integração**               | Compile-time (Tightly Coupled) | Compile-time (Managed) | Runtime (Decoupled) |
| **Independência de Deploy**  | Nenhuma           | Parcial (Pipeline única) | Total (Pipelines isoladas) |
| **Complexidade Operacional** | Baixa             | Média             | Alta (Exige Orquestração) |
| **Autonomia de Times**       | Limitada pela Pipeline | Governança Compartilhada | Times "End-to-End" (Vertical) |
| **Gestão de Dependências**   | Única (Risco de conflito) | Centralizada (Versionamento único) | Poliglota / Compartilhada |
| **Resiliência**              | Frágil (Falha total) | Moderada          | Alta (Isolamento de Erros) |

---

## 5. Conclusão e Impacto Organizacional (Lei de Conway)

A evolução apresentada confirma que a **arquitetura de software deve refletir a estrutura de comunicação da empresa**:  
- Monólitos atendem bem a times pequenos.  
- Arquitetura Distribuída é a resposta para complexidade moderna, permitindo escalabilidade técnica e humana.  

A escolha de **Next.js** e **Module Federation** demonstra uma abordagem de vanguarda, alinhada com estudos de Mezzalira (2022) e Peltonen et al. (2021), provando que é possível manter a consistência de sistemas complexos sem sacrificar a velocidade de entrega dos desenvolvedores.

---

## Apêndice: Visão Técnica dos Diretórios

- **[A] O Legado: `frontend-monolith-angular`**  
  Demonstra o "Big Ball of Mud", onde lógica de negócio e UI estão entrelaçadas em uma única pasta `src/app`.

- **[B] A Transição: `frontend-monorepo-react`**  
  Foco em governança. Demonstra pacotes versionados internamente (`@shared/domain`) e economia de tempo com cache de build.

- **[C] O Estado da Arte: `microfrontends-shell-nextjs`**  
  Foco em orquestração:  
  - **Shell (Host)**: Gerencia autenticação e rotas.  
  - **MFEs (Remotes)**: Aplicativos independentes via Module Federation.  
  - **Backend**: Bounded contexts seguindo a arquitetura de microserviços.
