const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menu mobile
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');
function fecharMenu() { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) fecharMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });

// Entrada suave dos blocos ao rolar
const io = new IntersectionObserver((itens) => itens.forEach((i) => {
  if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Simulação curta do cadastro no Telegram (dados fictícios), em loop
const roteiro = [
  ['bot', 'Bem-vindo! Aceita o termo de participação?'],
  ['me', 'Aceito'],
  ['bot', 'Qual é o seu nome completo?'],
  ['me', 'Marina Rocha'],
  ['bot', 'Enviei um código para seu e-mail. Digite:'],
  ['me', '482915'],
  ['bot', 'E-mail confirmado. Agora seu CPF:'],
  ['me', '529.982.247-25'],
  ['bot', 'Envie a foto do documento.'],
  ['me', 'cnh.jpg'],
  ['bot', 'Cadastro enviado! Você recebe o resultado aqui.'],
];
const chat = document.getElementById('chat');
const toast = document.getElementById('toast');
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

function bolha(tipo, texto) {
  const el = document.createElement('div');
  el.className = `msg msg--${tipo}`;
  el.textContent = texto;
  chat.append(el);
  while (chat.children.length > 7) chat.firstElementChild.remove();
  return el;
}

async function tocar() {
  for (;;) {
    chat.replaceChildren();
    toast.classList.remove('show');
    for (const [tipo, texto] of roteiro) {
      if (tipo === 'bot') { const d = bolha('typing', 'digitando…'); await esperar(650); d.remove(); }
      else await esperar(850);
      bolha(tipo, texto);
    }
    await esperar(900);
    toast.classList.add('show');
    await esperar(4500);
  }
}

if (calmo) {
  roteiro.slice(-7).forEach(([t, m]) => bolha(t, m));
  toast.classList.add('show');
} else {
  tocar();
}

// Formulário: monta e-mail pronto (nada é enviado ou guardado pelo site)
const form = document.getElementById('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let primeiroErro = null;
  for (const id of ['nome', 'escritorio']) {
    const campo = document.getElementById(`f-${id}`);
    const vazio = !campo.value.trim();
    campo.setAttribute('aria-invalid', vazio);
    campo.setAttribute('aria-describedby', `e-${id}`);
    document.getElementById(`e-${id}`).hidden = !vazio;
    if (vazio && !primeiroErro) primeiroErro = campo;
  }
  if (primeiroErro) return primeiroErro.focus();

  const d = new FormData(form);
  const corpo = `Olá! Quero agendar uma demonstração do SBL.\n\nNome: ${d.get('nome')}\nEscritório: ${d.get('escritorio')}\nTelefone: ${d.get('telefone') || '-'}\nHabilitações por mês: ${d.get('volume')}`;
  location.href = `mailto:dambrosimcolodete@gmail.com?subject=${encodeURIComponent('Demonstração do SBL')}&body=${encodeURIComponent(corpo)}`;
});
