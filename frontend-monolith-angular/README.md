# Arquitetura Front-end Monolítica: Estudo de Caso em Sistemas Legados com Angular

Este repositório apresenta uma implementação de referência de uma **Arquitetura Monolítica Integrada**, desenvolvida para fins acadêmicos no contexto de um Trabalho de Conclusão de Curso (TCC) de pós-graduação. O projeto exemplifica o padrão de "Monólito de Processo Único", onde as camadas de apresentação, lógica de negócio, persistência e design residem em um único artefato de software.

## 1. Descrição da Arquitetura

A arquitetura aqui apresentada rompe com o paradigma moderno de microserviços e separação estrita entre *frontend* e *backend*. Em vez disso, utiliza o framework **Angular** como o orquestrador central de toda a aplicação. 

Neste modelo, o código que define o esquema do banco de dados, os controladores de API e a interface do usuário compartilham o mesmo ciclo de vida de desenvolvimento, build e deploy.

### Estrutura do Repositório

```text
frontend-monolith-angular/
├── src/
│   └── app/
│       ├── frontend/          # Camada de Apresentação (Angular Components/Pages)
│       │   ├── pages/         # Páginas da aplicação
│       │   ├── components/    # Componentes específicos de negócio
│       │   └── styles/        # Estilos globais acoplados
│       ├── backend/           # Camada de Lógica de Negócio (Simulada/Integrada)
│       │   ├── controllers/   # Orquestração de requisições
│       │   ├── services/      # Regras de negócio
│       │   └── repositories/  # Acesso a dados
│       ├── database/          # Camada de Persistência
│       │   ├── schemas/       # Definição de entidades (TypeORM)
│       │   └── migrations/    # Evolução do banco de dados
│       └── design-ui/         # Sistema de Design Interno
│           └── shared-ui/     # Componentes e tokens de UI compartilhados
├── package.json               # Dependências únicas e compartilhadas
└── tsconfig.json              # Configuração de compilação unificada
```

## 2. Justificativa Tecnológica: Angular no Monólito

A escolha do **Angular** justifica-se pela sua natureza *opinionated* e estruturada, que permite organizar grandes bases de código em um único projeto. Em sistemas legados ou monólitos complexos, o Angular oferece:

*   **Tipagem Forte (TypeScript):** Essencial para manter a integridade entre as camadas de banco e UI.
*   **Injeção de Dependência:** Facilita a integração de serviços de "backend" diretamente nos componentes de "frontend".
*   **Modularidade Interna:** Embora o deploy seja único, o Angular permite uma organização lógica que mitiga o caos em sistemas de grande porte.

## 3. Integração e Acoplamento

Diferente de arquiteturas desacopladas, este projeto demonstra um **forte acoplamento proposital**:

| Camada | Forma de Acoplamento |
| :--- | :--- |
| **Frontend & Backend** | Componentes importam diretamente controladores e serviços, sem necessidade de chamadas HTTP externas em tempo de execução. |
| **Backend & Banco** | As entidades do banco de dados são utilizadas como modelos de dados na UI, criando uma dependência direta do esquema. |
| **Design & Aplicação** | Tokens de design (cores, espaçamentos) são constantes TypeScript importadas diretamente pelos componentes. |

## 4. Análise Técnica

### Vantagens Iniciais
1.  **Simplicidade de Deploy:** Um único artefato (`dist/`) contém toda a inteligência do sistema.
2.  **Consistência de Tipos:** Mudanças no esquema do banco de dados refletem imediatamente em erros de compilação no frontend, garantindo segurança de tipos *end-to-end*.
3.  **Baixa Latência Interna:** A comunicação entre camadas ocorre via chamadas de função em memória, eliminando o *overhead* de rede.

### Limitações e Débito Técnico
*   **Escalabilidade:** Não é possível escalar apenas a camada de processamento de dados sem replicar toda a interface do usuário.
*   **Barreira de Atualização:** Uma falha em uma regra de negócio no "backend" exige o re-deploy de toda a interface visual.
*   **Conflitos de Dependência:** Todas as bibliotecas (UI, Banco, Servidor) devem ser compatíveis entre si, dificultando a adoção de novas tecnologias em partes isoladas.

## 5. Contexto Acadêmico e Sistemas Legados

Este material é fundamental para a compreensão de **Sistemas Legados** em grandes corporações. Muitas vezes, a migração para microserviços é inviável financeiramente, tornando o domínio da manutenção de monólitos uma competência crítica para arquitetos de software. Este repositório serve como base para estudos sobre refatoração, estrangulamento de monólitos (*Strangler Fig Pattern*) e evolução de arquiteturas de software.

---
**Nota:** Este projeto foi desenvolvido como material de apoio para bancas examinadoras (ex: USP), focando na clareza estrutural e no rigor terminológico da Engenharia de Software.
