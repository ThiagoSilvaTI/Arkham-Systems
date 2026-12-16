// Arkham Systems — backend Node.js (Express)
// Recebe os pedidos de orçamento do formulário de contato.html
// Uso: npm install && npm start   (PORTA via variável PORT, padrão 3000)
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json({ limit: '50kb' }));
app.use(express.static(path.join(__dirname, '..', '..'))); // serve o site

app.post('/api/orcamento', (req, res) => {
  const { nome, contato, servico, mensagem, website } = req.body || {};
  if (website) return res.status(204).end(); // honeypot anti-spam
  if (!nome || !contato || !servico) {
    return res.status(400).json({ erro: 'Preencha nome, contato e serviço.' });
  }
  const pedido = { nome, contato, servico, mensagem: mensagem || '', recebidoEm: new Date().toISOString() };
  fs.appendFileSync(path.join(__dirname, 'orcamentos.jsonl'), JSON.stringify(pedido) + '\n');
  // TODO: enviar e-mail/WhatsApp de aviso aqui (ex.: nodemailer com SMTP da empresa)
  res.status(201).json({ ok: true, mensagem: 'Pedido recebido. A Arkham Systems retorna em breve.' });
});

app.listen(process.env.PORT || 3000, () => console.log('Arkham Systems no ar 🚀'));
