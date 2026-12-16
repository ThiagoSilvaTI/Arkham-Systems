// Arkham Systems — interações do site (Glass UI)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Brilho que segue o mouse nos cards
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100) + '%');
    card.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100) + '%');
  });
});

// FAQ
document.querySelectorAll('.faq-item button').forEach(btn => {
  btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
});

// Menu mobile
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
if (nav && menuBtn) {
  menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// Formulário de orçamento
// Tenta enviar para o backend em /api/orcamento (Node.js, Python ou PHP — ver README).
// Se o site estiver só no GitHub Pages (sem backend), prepara a mensagem e
// direciona o cliente para o Instagram da Arkham Systems.
const form = document.getElementById('orcamentoForm');
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.website) return; // honeypot anti-spam
    const texto = `Olá, Arkham Systems! Meu nome é ${data.nome}. Tenho interesse em: ${data.servico}. ${data.mensagem || ''}`.trim();
    status.className = 'status show';
    status.textContent = 'Enviando seu pedido de orçamento...';
    try {
      const res = await fetch('/api/orcamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('backend indisponível');
      status.textContent = 'Pedido enviado com sucesso! A Arkham Systems retorna em breve. ✅';
      form.reset();
    } catch {
      try { await navigator.clipboard.writeText(texto); } catch {}
      status.innerHTML = 'Mensagem pronta e copiada! Toque no botão abaixo para enviar pelo Instagram — é só colar na conversa.';
      const link = document.getElementById('instaFallback');
      if (link) link.style.display = 'inline-flex';
    }
  });
}
