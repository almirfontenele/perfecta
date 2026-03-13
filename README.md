# Perfecta 360 Solutions - Vanilla Version

Este projeto foi convertido de React para HTML/CSS/JS puro seguindo boas práticas de desenvolvimento.

## Estrutura do Projeto

- **frontend/**: Contém todos os arquivos estáticos (HTML, CSS, JS).
  - `index.html`: Estrutura semântica e acessível.
  - `css/style.css`: Estilização moderna usando Variáveis CSS e Flexbox/Grid.
  - `js/script.js`: Lógica funcional para menu mobile, scroll suave e formulário.
- **backend/**: Servidor Node.js (Express) para servir os arquivos e processar leads.

## Como Executar

1.  Navegue até a pasta `backend`:
    ```bash
    cd backend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie o servidor:
    ```bash
    npm start
    ```
4.  Acesse `http://localhost:3000` no seu navegador.

## Boas Práticas Aplicadas

- **Semântica HTML5**: Uso correto de tags como `<nav>`, `<header>`, `<section>`, `<article>`, `<footer` para melhor SEO e acessibilidade.
- **Design System com CSS Variables**: Facilita a manutenção e garante consistência visual em todo o projeto.
- **Mobile-First & Responsivo**: O layout se adapta perfeitamente a qualquer tamanho de tela sem dependência de frameworks pesados.
- **Vanilla JavaScript (ES6)**: Lógica limpa e eficiente sem o overhead de bibliotecas de terceiros.
- **Segurança no Backend**: Implementação de `helmet` para proteção de cabeçalhos HTTP e CORS configurado.
- **Performance**: Ícones em SVG inline e carregamento otimizado de fontes.
