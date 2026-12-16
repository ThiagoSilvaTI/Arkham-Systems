# Arkham Systems — Site oficial

Site institucional em **Glass UI** (preto e vermelho), com páginas separadas e
formulário de orçamento.

## Páginas

| Arquivo          | Conteúdo                                              |
| ---------------- | ----------------------------------------------------- |
| `index.html`     | Início: logo, chamada principal, serviços e preços   |
| `servicos.html`  | Serviços, preços e dúvidas frequentes                 |
| `empresa.html`     | Importância de ter site e sistema de gerenciamento    |
| `processo.html`  | Como funciona (4 passos) e tecnologias utilizadas     |
| `contato.html`   | Formulário de solicitação de orçamento                |

## Estrutura

```
styles.css   → todo o visual (Glass UI, animações, responsivo)
script.js      → animações ao rolar, menu mobile, FAQ e formulário
assets/arkham-logo.jpeg    → logo oficial
assets/arkham-logo.jpeg → emblema recortado (cabeçalho e favicon)
backend/node/          → servidor Node.js (Express)
backend/python/        → servidor Python (Flask)
backend/php/           → endpoint PHP do formulário
```

## Como publicar

### GitHub Pages (atual)
O GitHub Pages hospeda apenas **HTML, CSS e JavaScript**. Publique os arquivos
`.html`, `styles.css`, `script.js` e a pasta `assets/` e o site funciona completo. Nesse modo, o
formulário de orçamento prepara a mensagem, copia e direciona o cliente para
o Instagram [@arkhamsystems](https://www.instagram.com/arkhamsystems/).

### Com backend (Node.js, Python ou PHP)
Para o formulário enviar de verdade (salvar pedidos, mandar e-mail/WhatsApp),
hospede **um** dos três backends — os três fazem a mesma coisa, escolha o da
sua hospedagem:

- **Node.js:** `cd backend/node && npm install && npm start`
- **Python:** `cd backend/python && pip install -r requirements.txt && python app.py`
- **PHP:** hospedagem PHP comum; aponte `/api/orcamento` para `backend/php/orcamento.php`

O formulário já envia para `POST /api/orcamento` automaticamente quando há
backend. Os pedidos ficam salvos em `orcamentos.jsonl` na pasta do backend.

## Preços exibidos

Sites a partir de R$ 800 · Automações a partir de R$ 500 ·
Sistemas web a partir de R$ 2.500 · Aplicativos a partir de R$ 3.500
