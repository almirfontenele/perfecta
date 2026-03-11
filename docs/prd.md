# Documento de Especificação: Landing Page - Perfecta 360 Solutions

## 1. Visão Geral
**Objetivo:** Criar uma landing page de alta conversão para a **Perfecta 360 Solutions**, apresentando seu ecossistema completo de serviços imobiliários (Construtora, Incorporadora, Administradora) e incentivando os visitantes a entrarem em contato para novos projetos ou gestão patrimonial.

**Público-Alvo:** Investidores imobiliários, síndicos, proprietários de imóveis e clientes finais buscando construção de alta qualidade, projetos "Chave na Mão" ou administração eficiente de condomínios.

## 2. Estrutura da Landing Page (Sitemap Single-Page)
A página será estruturada em seções lógicas para guiar o usuário desde a descoberta da marca até a chamada de ação (contato).

### 2.1. Hero Section (Dobra Principal)
*   **Headline (H1):** Soluções 360° do projeto à gestão patrimonial.
*   **Subheadline (H2):** Excelência técnica em construção, incorporação e administração inteligente de imóveis e condomínios para quem busca segurança e transparência.
*   **Call to Action (CTA) Principal:** "Transforme seu projeto em realidade" (Botão âncora para formulário de contato ou WhatsApp).
*   **Background:** Vídeo curto em loop ou imagem de alta resolução de um empreendimento sofisticado, transmitindo solidez.

### 2.2. Sobre Nós (Nossa História)
*   **Título:** Desde 2009: Mais de uma década de segurança para você.
*   **Texto:** A Perfecta nasceu para simplificar a complexidade do setor imobiliário. Entendemos que uma obra é mais do que tijolos; é um investimento e um sonho. Por isso, unimos engenharia de precisão com uma gestão transparente, garantindo que cada detalhe seja perfeito.
*   **Pilares/Valores em Destaque:** Solidez | Transparência | Inovação.

### 2.3. Nossos Serviços (O Ecossistema Perfecta)
Apresentação em formato de *cards* ou abas (tabs) detalhando as 3 grandes áreas:

1.  **Construção e Incorporação:**
    *   Obras de pequeno, médio e grande porte.
    *   Segmentos: Residencial, Comercial e Industrial.
    *   Foco em engenharia de alto desempenho e cumprimento rigoroso de prazos com qualidade superior.
2.  **Projetos e Design de Interiores (Turnkey):**
    *   O conceito de "Chave na Mão", valorizando o imóvel desde a planta.
    *   **Etapas:** Planta (Concepção) ➔ Obra (Execução) ➔ Decoração (Personalização) ➔ Entrega.
3.  **Administração de Imóveis e Condomínios:**
    *   Gestão condominial estratégica focada em inteligência além da entrega das chaves.
    *   **Benefícios:** Redução de custos operacionais, Manutenção preventiva e Valorização constante do patrimônio.

### 2.4. A Vantagem Perfecta (Diferenciais Competitivos)
*   **Solução Full Service:** Cuidamos de tudo, do alicerce à administração.
*   **Equipe Multidisciplinar:** Arquitetos, engenheiros e gestores trabalhando de forma integrada no seu projeto.
*   **Tecnologia:** Uso de softwares de ponta para acompanhamento e gestão 100% transparente.

### 2.5. Portfólio / Casos de Sucesso (Espaço Reservado)
*   Galeria de imagens com estilo minimalista mostrando projetos entregues, antes/depois de designs de interiores ou dados sobre a metragem sob gestão.

### 2.6. Rodapé e Contato (Footer & Lead Capture)
*   **Formulário Estratégico:** Campos para Nome, E-mail, Telefone, "Qual serviço você busca?" (Construção, Projetos ou Administração), e Mensagem.
*   **Informações de Contato:**
    *   **Telefone / WhatsApp:** +55 11 91513-5005
    *   **Site:** grupoperfecta.com.br
    *   **Endereço:** Edifício The Hill Office | Conj. 21. Rua Dep. João Sussumo Hirata, 940 - Jd. Ampliação (Esquina com Av. Giovanni Gronchi, 5443). São Paulo - SP | CEP: 05715-010.
    *   **CNPJ:** 11.098.625/0001-54
*   Links para Redes Sociais.

## 3. Especificação Técnica (Stack & Boas Práticas)

### 3.1. Frontend (React)
*   **Framework:** React (recomendado com Vite para build rápido ou Next.js se SEO server-side for uma prioridade absoluta).
*   **Estilização:** CSS Modules, Styled-Components ou Tailwind CSS, mantendo um design system consistente.
*   **Componentização:** Estrutura modular (ex: `Hero`, `About`, `Services`, `ContactForm`), promovendo reuso e manutenção facilitada.
*   **Gerenciamento de Estado:** React Hooks nativos (`useState`, `useEffect`) ou Context API, dado que a complexidade de estado de uma landing page é baixa.
*   **Performance:** 
    *   Lazy loading de imagens (usando formatos modernos como WebP).
    *   Code splitting para carregar apenas o que é necessário.
*   **Boas Práticas de Código:** 
    *   Uso de ESLint e Prettier para padronização.
    *   Arquitetura de pastas limpa (ex: `/src/components`, `/src/assets`, `/src/styles`).
*   **Acessibilidade (a11y):** Uso correto de tags semânticas ARIA, contraste adequado de cores e navegação por teclado.

### 3.2. Backend / API (Node.js)
*   **Ambiente:** Node.js com Express.js ou Fastify (para processamento leve e rápido).
*   **Funcionalidade Principal:** Receber os dados do formulário de contato (Nome, E-mail, Telefone, Serviço, Mensagem).
*   **Integrações:**
    *   Envio automático de e-mail (ex: via Nodemailer, SendGrid ou AWS SES) notificando a equipe comercial da Perfecta.
    *   Integração opcional com CRM (ex: RD Station, HubSpot) caso o cliente utilize no futuro.
*   **Segurança e Boas Práticas:**
    *   Validação de dados de entrada com bibliotecas como Joi ou Zod (para evitar envios malformados).
    *   Proteção contra ataques de força bruta e injeções com Rate Limiting e Helmet.
    *   CORS configurado estritamente para aceitar apenas requisições do domínio do Frontend.
*   **Arquitetura:** Padrão MVC simplificado ou arquitetura em camadas (Router -> Controller -> Service).

### 3.3. Requisitos de Design e SEO
*   **Identidade Visual:** Design "Premium", sóbrio e moderno (alinhado com o manual da marca Perfecta).
*   **Responsividade:** Layout "Mobile First", garantindo perfeita navegação e legibilidade em smartphones.
*   **SEO Técnico:** Marcação semântica, meta tags dinâmicas (Open Graph, Twitter Cards) e sitemap xml.
*   **Integrações Externas:** Botão flutuante do WhatsApp dinâmico, Analytics (Google Analytics/Tag Manager) para rastreamento de conversão.

## 4. Próximos Passos Recomendados
1.  **Aprovação:** Validar este escopo e estrutura de conteúdo.
2.  **Ativos:** Receber os arquivos de Logotipo em alta definição e fotos oficiais institucionais / de portfólio.
3.  **Design (UI):** Iniciar a prototipação da página no Figma.
4.  **Desenvolvimento:** Codificar a landing page baseada no design aprovado.
